'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MessageSquare,
  Video,
  Calendar,
  CheckCircle2,
  Clock,
  Eye,
  MousePointerClick,
  Reply,
  Send,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Communication, CommunicationType } from '@/lib/types/outreach';
import { format } from 'date-fns';

interface CommunicationHistoryProps {
  communications: Communication[];
  onSendEmail?: () => void;
  onLogCall?: () => void;
}

export function CommunicationHistory({
  communications,
  onSendEmail,
  onLogCall,
}: CommunicationHistoryProps) {
  const [filter, setFilter] = useState<'all' | CommunicationType>('all');

  const getTypeIcon = (type: CommunicationType) => {
    const icons: Record<CommunicationType, React.ReactNode> = {
      [CommunicationType.EMAIL_SENT]: <Mail className="w-4 h-4" />,
      [CommunicationType.EMAIL_RECEIVED]: <Mail className="w-4 h-4" />,
      [CommunicationType.CALL]: <Phone className="w-4 h-4" />,
      [CommunicationType.NOTE]: <MessageSquare className="w-4 h-4" />,
      [CommunicationType.STAGE_CHANGE]: <MessageSquare className="w-4 h-4" />,
      [CommunicationType.MEETING]: <Video className="w-4 h-4" />,
      [CommunicationType.LINKEDIN_MESSAGE]: <MessageSquare className="w-4 h-4" />,
      [CommunicationType.SMS]: <MessageSquare className="w-4 h-4" />,
    };
    return icons[type] || <MessageSquare className="w-4 h-4" />;
  };

  const getTypeColor = (type: CommunicationType) => {
    const colors: Record<CommunicationType, string> = {
      [CommunicationType.EMAIL_SENT]: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
      [CommunicationType.EMAIL_RECEIVED]: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
      [CommunicationType.CALL]: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',
      [CommunicationType.NOTE]: 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300',
      [CommunicationType.STAGE_CHANGE]: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300',
      [CommunicationType.MEETING]: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300',
      [CommunicationType.LINKEDIN_MESSAGE]: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300',
      [CommunicationType.SMS]: 'bg-pink-100 text-pink-700 dark:bg-pink-950 dark:text-pink-300',
    };
    return colors[type] || 'bg-gray-100 text-gray-700 dark:bg-gray-950 dark:text-gray-300';
  };

  const getTypeLabel = (type: CommunicationType) => {
    const labels: Record<CommunicationType, string> = {
      [CommunicationType.EMAIL_SENT]: 'Email Sent',
      [CommunicationType.EMAIL_RECEIVED]: 'Email Received',
      [CommunicationType.CALL]: 'Phone Call',
      [CommunicationType.NOTE]: 'Note',
      [CommunicationType.STAGE_CHANGE]: 'Stage Change',
      [CommunicationType.MEETING]: 'Meeting',
      [CommunicationType.LINKEDIN_MESSAGE]: 'LinkedIn',
      [CommunicationType.SMS]: 'SMS',
    };
    return labels[type] || 'Communication';
  };

  const getDirectionIcon = (direction?: 'sent' | 'received') => {
    return direction === 'sent' ? (
      <Send className="w-3 h-3" />
    ) : (
      <Reply className="w-3 h-3" />
    );
  };

  const filteredCommunications =
    filter === 'all'
      ? communications
      : communications.filter((c) => c.type === filter);

  const sortedCommunications = [...filteredCommunications].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const stats = {
    total: communications.length,
    emails: communications.filter((c) => c.type === CommunicationType.EMAIL_SENT || c.type === CommunicationType.EMAIL_RECEIVED).length,
    calls: communications.filter((c) => c.type === CommunicationType.CALL).length,
    meetings: communications.filter((c) => c.type === CommunicationType.MEETING).length,
  };

  return (
    <div className="space-y-4">
      {/* Header with Actions */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Communication History</h3>
          <p className="text-sm text-muted-foreground">
            {stats.total} total interactions
          </p>
        </div>
        <div className="flex items-center gap-2">
          {onSendEmail && (
            <Button size="sm" onClick={onSendEmail}>
              <Mail className="w-4 h-4 mr-2" />
              Send Email
            </Button>
          )}
          {onLogCall && (
            <Button size="sm" variant="outline" onClick={onLogCall}>
              <Phone className="w-4 h-4 mr-2" />
              Log Call
            </Button>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
              <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.emails}</p>
              <p className="text-xs text-muted-foreground">Emails</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-950 flex items-center justify-center">
              <Phone className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.calls}</p>
              <p className="text-xs text-muted-foreground">Calls</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-950 flex items-center justify-center">
              <Video className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.meetings}</p>
              <p className="text-xs text-muted-foreground">Meetings</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-950 flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.total}</p>
              <p className="text-xs text-muted-foreground">Total</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filter Tabs */}
      <Tabs value={filter} onValueChange={(v) => setFilter(v as 'all' | CommunicationType)}>
        <TabsList>
          <TabsTrigger value="all">All ({stats.total})</TabsTrigger>
          <TabsTrigger value={CommunicationType.EMAIL_SENT}>
            Emails ({stats.emails})
          </TabsTrigger>
          <TabsTrigger value={CommunicationType.CALL}>
            Calls ({stats.calls})
          </TabsTrigger>
          <TabsTrigger value={CommunicationType.MEETING}>
            Meetings ({stats.meetings})
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Communication List */}
      <div className="space-y-3 max-h-[600px] overflow-y-auto">
        {sortedCommunications.map((comm, idx) => (
          <motion.div
            key={comm.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <Card className="p-4 hover:shadow-md transition-shadow">
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${getTypeColor(
                      comm.type
                    )}`}
                  >
                    {getTypeIcon(comm.type)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold">{comm.subject || getTypeLabel(comm.type)}</h4>
                      <Badge variant="secondary" className="text-xs">
                        {comm.direction === 'sent' ? 'Sent' : 'Received'}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      <span>{format(new Date(comm.timestamp), 'MMM d, yyyy h:mm a')}</span>
                      {comm.from && (
                        <>
                          <span>•</span>
                          <span>from {comm.from}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Direction Indicator */}
                <div
                  className={`p-2 rounded-lg ${
                    comm.direction === 'sent'
                      ? 'bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400'
                      : 'bg-green-100 text-green-600 dark:bg-green-950 dark:text-green-400'
                  }`}
                >
                  {getDirectionIcon(comm.direction)}
                </div>
              </div>

              {/* Body */}
              {comm.body && (
                <p className="text-sm text-muted-foreground mb-3 line-clamp-3">{comm.body}</p>
              )}

              {/* Email Metrics */}
              {(comm.type === CommunicationType.EMAIL_SENT || comm.type === CommunicationType.EMAIL_RECEIVED) && comm.metadata && (
                <div className="flex items-center gap-4 pt-3 border-t border-border">
                  {comm.metadata.opened !== undefined && (
                    <div className="flex items-center gap-1 text-xs">
                      {comm.metadata.opened ? (
                        <>
                          <Eye className="w-3 h-3 text-green-600" />
                          <span className="text-green-600 font-medium">Opened</span>
                        </>
                      ) : (
                        <>
                          <Clock className="w-3 h-3 text-muted-foreground" />
                          <span className="text-muted-foreground">Not opened</span>
                        </>
                      )}
                    </div>
                  )}
                  {comm.metadata.clicked !== undefined && comm.metadata.clicked && (
                    <div className="flex items-center gap-1 text-xs">
                      <MousePointerClick className="w-3 h-3 text-blue-600" />
                      <span className="text-blue-600 font-medium">Clicked</span>
                    </div>
                  )}
                </div>
              )}

              {/* Attachments */}
              {comm.attachments && comm.attachments.length > 0 && (
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
                  <Badge variant="outline" className="text-xs">
                    {comm.attachments.length} attachment{comm.attachments.length > 1 ? 's' : ''}
                  </Badge>
                </div>
              )}
            </Card>
          </motion.div>
        ))}

        {sortedCommunications.length === 0 && (
          <Card className="p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No communications yet</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Start engaging with this candidate
            </p>
            {onSendEmail && (
              <Button onClick={onSendEmail}>
                <Mail className="w-4 h-4 mr-2" />
                Send First Email
              </Button>
            )}
          </Card>
        )}
      </div>
    </div>
  );
}
