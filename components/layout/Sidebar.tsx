'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Home,
  Search,
  Bot,
  Users,
  Settings,
  BarChart3,
  Target,
  ChevronLeft,
  Command,
  List,
  Mail,
  Repeat,
  Send,
  Layers,
  Menu,
  X,
} from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

interface NavItem {
  title: string;
  href: string;
  icon: React.ReactNode;
  badge?: string;
  shortcut?: string;
}

const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: <Home className="w-4 h-4" />,
    shortcut: '⌘D',
  },
  {
    title: 'Search',
    href: '/search',
    icon: <Search className="w-4 h-4" />,
    shortcut: '⌘K',
  },
  {
    title: 'AI Agents',
    href: '/agents',
    icon: <Bot className="w-4 h-4" />,
    badge: '3',
  },
  {
    title: 'Candidates',
    href: '/candidates',
    icon: <Users className="w-4 h-4" />,
    badge: '1,248',
  },
];

const listItems: NavItem[] = [
  {
    title: 'My Lists',
    href: '/lists',
    icon: <List className="w-4 h-4" />,
    badge: '3',
  },
  {
    title: 'Pipeline',
    href: '/pipeline',
    icon: <Layers className="w-4 h-4" />,
  },
];

const outreachItems: NavItem[] = [
  {
    title: 'Templates',
    href: '/outreach/templates',
    icon: <Mail className="w-4 h-4" />,
    badge: '3',
  },
  {
    title: 'Sequences',
    href: '/outreach/sequences',
    icon: <Repeat className="w-4 h-4" />,
    badge: '1',
  },
  {
    title: 'Campaigns',
    href: '/outreach/campaigns',
    icon: <Send className="w-4 h-4" />,
    badge: '2',
  },
];

const analyticsItems: NavItem[] = [
  {
    title: 'Analytics',
    href: '/analytics',
    icon: <BarChart3 className="w-4 h-4" />,
  },
];

const bottomNavItems: NavItem[] = [
  {
    title: 'Settings',
    href: '/settings',
    icon: <Settings className="w-4 h-4" />,
  },
];

interface SidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    if (onMobileClose) {
      onMobileClose();
    }
  }, [pathname]);

  const handleNavClick = (href: string) => {
    router.push(href);
    if (onMobileClose) {
      onMobileClose();
    }
  };

  const sidebarContent = (
    <>
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-border">
        {!collapsed && (
          <Link href="/" onClick={onMobileClose}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
            >
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold">Talist</span>
            </motion.div>
          </Link>
        )}
        {collapsed && (
          <Link href="/" className="mx-auto" onClick={onMobileClose}>
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity">
              <Target className="w-5 h-5 text-white" />
            </div>
          </Link>
        )}
        {/* Mobile close button */}
        {mobileOpen && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onMobileClose}
            className="lg:hidden h-8 w-8"
          >
            <X className="w-5 h-5" />
          </Button>
        )}
      </div>

      {/* Search Quick Access */}
      {!collapsed && (
        <div className="px-3 py-4">
          <Button
            variant="outline"
            className="w-full justify-start gap-2 text-muted-foreground"
            onClick={() => handleNavClick('/search')}
          >
            <Search className="w-4 h-4" />
            <span className="flex-1 text-left">Quick search...</span>
            <kbd className="pointer-events-none hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
              <Command className="w-3 h-3" />K
            </kbd>
          </Button>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-3 py-2 overflow-y-auto">
        {/* Main Navigation */}
        <div className="space-y-1 mb-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <motion.button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                whileHover={{ x: collapsed ? 0 : 4 }}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                )}
              >
                <span className={cn(collapsed && 'mx-auto')}>{item.icon}</span>
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left">{item.title}</span>
                    {item.badge && (
                      <Badge
                        variant="secondary"
                        className={cn(
                          'ml-auto text-xs',
                          isActive && 'bg-white/20 text-white'
                        )}
                      >
                        {item.badge}
                      </Badge>
                    )}
                    {item.shortcut && !item.badge && (
                      <kbd className="pointer-events-none hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-60">
                        {item.shortcut}
                      </kbd>
                    )}
                  </>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Lists Section */}
        {!collapsed && (
          <div className="mb-4">
            <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Lists
            </div>
            <div className="space-y-1">
              {listItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <motion.button
                    key={item.href}
                    onClick={() => handleNavClick(item.href)}
                    whileHover={{ x: 4 }}
                    className={cn(
                      'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                    )}
                  >
                    {item.icon}
                    <span className="flex-1 text-left">{item.title}</span>
                    {item.badge && (
                      <Badge
                        variant="secondary"
                        className={cn(
                          'ml-auto text-xs',
                          isActive && 'bg-white/20 text-white'
                        )}
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>
        )}

        {/* Outreach Section */}
        {!collapsed && (
          <div className="mb-4">
            <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Outreach
            </div>
            <div className="space-y-1">
              {outreachItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <motion.button
                    key={item.href}
                    onClick={() => handleNavClick(item.href)}
                    whileHover={{ x: 4 }}
                    className={cn(
                      'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                    )}
                  >
                    {item.icon}
                    <span className="flex-1 text-left">{item.title}</span>
                    {item.badge && (
                      <Badge
                        variant="secondary"
                        className={cn(
                          'ml-auto text-xs',
                          isActive && 'bg-white/20 text-white'
                        )}
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>
        )}

        {/* Analytics Section */}
        {!collapsed && (
          <div className="mb-4">
            <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Insights
            </div>
            <div className="space-y-1">
              {analyticsItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <motion.button
                    key={item.href}
                    onClick={() => handleNavClick(item.href)}
                    whileHover={{ x: 4 }}
                    className={cn(
                      'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                    )}
                  >
                    {item.icon}
                    <span className="flex-1 text-left">{item.title}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-border p-3 space-y-1">
        {bottomNavItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <motion.button
              key={item.href}
              onClick={() => handleNavClick(item.href)}
              whileHover={{ x: collapsed ? 0 : 4 }}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-white'
                  : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              )}
            >
              <span className={cn(collapsed && 'mx-auto')}>{item.icon}</span>
              {!collapsed && <span className="flex-1 text-left">{item.title}</span>}
            </motion.button>
          );
        })}

        {!collapsed && (
          <div className="pt-2 flex items-center justify-between">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCollapsed(!collapsed)}
              className="h-8 w-8 hidden lg:flex"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
          </div>
        )}

        {collapsed && (
          <div className="flex flex-col items-center gap-2 pt-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCollapsed(!collapsed)}
              className="h-8 w-8 hidden lg:flex"
            >
              <ChevronLeft className="w-4 h-4 rotate-180" />
            </Button>
          </div>
        )}
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 80 : 240 }}
        className="hidden lg:flex fixed left-0 top-0 h-screen bg-background border-r border-border flex-col z-40"
      >
        {sidebarContent}
      </motion.aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onMobileClose}
              className="lg:hidden fixed inset-0 bg-black/50 z-40"
            />
            {/* Sidebar */}
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="lg:hidden fixed left-0 top-0 h-screen w-[280px] bg-background border-r border-border flex flex-col z-50"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// Mobile Header Component
export function MobileHeader({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-background border-b border-border flex items-center justify-between px-4 z-30">
      <Link href="/" className="flex items-center space-x-2">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
          <Target className="w-5 h-5 text-white" />
        </div>
        <span className="text-lg font-bold">Talist</span>
      </Link>
      <Button variant="ghost" size="icon" onClick={onMenuClick}>
        <Menu className="w-5 h-5" />
      </Button>
    </header>
  );
}
