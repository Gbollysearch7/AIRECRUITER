'use client';

import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Maximize2, Minimize2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SplitViewPanelProps {
  url: string | null;
  onClose: () => void;
  title?: string;
}

export function SplitViewPanel({ url, onClose, title }: SplitViewPanelProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isMaximized, setIsMaximized] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);

  useEffect(() => {
    if (url) {
      setIsLoading(true);
    }
  }, [url]);

  const handleRefresh = () => {
    if (iframeRef.current) {
      setIsLoading(true);
      iframeRef.current.src = iframeRef.current.src;
    }
  };

  const handleOpenExternal = () => {
    if (url) {
      window.open(url, '_blank');
    }
  };

  return (
    <AnimatePresence>
      {url && (
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{
            width: isMaximized ? '100%' : '50%',
            opacity: 1
          }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className={cn(
            "h-full border-l-2 border-border bg-background flex flex-col overflow-hidden",
            isMaximized && "fixed inset-0 z-50 border-l-0"
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/50">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-sm font-medium truncate ml-2">
                {title || 'LinkedIn Profile'}
              </span>
            </div>

            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={handleRefresh}
                title="Refresh"
              >
                <RefreshCw className={cn("w-4 h-4", isLoading && "animate-spin")} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={handleOpenExternal}
                title="Open in new tab"
              >
                <ExternalLink className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => setIsMaximized(!isMaximized)}
                title={isMaximized ? "Minimize" : "Maximize"}
              >
                {isMaximized ? (
                  <Minimize2 className="w-4 h-4" />
                ) : (
                  <Maximize2 className="w-4 h-4" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 hover:bg-red-100 hover:text-red-600"
                onClick={onClose}
                title="Close"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* URL Bar */}
          <div className="px-4 py-2 bg-muted/30 border-b border-border">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-background rounded-lg border border-border">
              <div className="w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center">
                <span className="text-white text-[10px] font-bold">in</span>
              </div>
              <span className="text-sm text-muted-foreground truncate flex-1">
                {url}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 relative">
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-background z-10">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                  <p className="text-sm text-muted-foreground">Loading profile...</p>
                </div>
              </div>
            )}

            {/* LinkedIn blocks iframe embedding, so we show a styled preview instead */}
            <div className="h-full flex flex-col items-center justify-center p-8 text-center">
              <div className="w-20 h-20 rounded-2xl bg-blue-600 flex items-center justify-center mb-6">
                <span className="text-white text-3xl font-bold">in</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">LinkedIn Profile</h3>
              <p className="text-muted-foreground mb-6 max-w-md">
                LinkedIn doesn't allow embedding profiles directly. Click the button below to view the full profile in a new tab.
              </p>
              <div className="flex gap-3">
                <Button
                  onClick={handleOpenExternal}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Open LinkedIn Profile
                </Button>
                <Button variant="outline" onClick={onClose}>
                  Close Panel
                </Button>
              </div>

              {/* Quick Actions */}
              <div className="mt-8 pt-8 border-t border-border w-full max-w-md">
                <p className="text-sm text-muted-foreground mb-4">Quick Actions</p>
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" size="sm" className="justify-start">
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                    </svg>
                    Send InMail
                  </Button>
                  <Button variant="outline" size="sm" className="justify-start">
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6zm9 4c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                    </svg>
                    Connect
                  </Button>
                  <Button variant="outline" size="sm" className="justify-start">
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/>
                    </svg>
                    Save Profile
                  </Button>
                  <Button variant="outline" size="sm" className="justify-start">
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
                    </svg>
                    Copy URL
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
