'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Simple toggle between neo (light) and neo-dark themes
 * For use on the home page - shows only neobrutalism options
 */
export function NeoThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" className="w-9 h-9">
        <Moon className="h-4 w-4" />
      </Button>
    );
  }

  const isLightMode = theme === 'neo';

  const toggleTheme = () => {
    setTheme(isLightMode ? 'neo-dark' : 'neo');
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className="w-9 h-9"
      onClick={toggleTheme}
    >
      {isLightMode ? (
        <Moon className="h-4 w-4" />
      ) : (
        <Sun className="h-4 w-4" />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
