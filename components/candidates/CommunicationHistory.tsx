'use client';

import { useState } from 'react';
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
    const icons = {
      [CommunicationType.EMAIL]: <Mail className="w-4 h-4" />,
      [CommunicationType.PHONE]: <Phone className="w-4 h-4" />,
      [CommunicationType.NOTE]: <MessageSquare className="w-4 h-4" />,
      [CommunicationType.MEETING]: <Video className="w-4 h-4" />,
      [CommunicationType.LINKEDIN]: <MessageSquare className="w-4 h-4" />,
    };
    return icons[type];
  };

  const getTypeColor = (type: CommunicationType) => {
    const colors = {
      [CommunicationType.EMAIL]: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
      [CommunicationType.PHONE]: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',
      [CommunicationType.NOTE]: 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300',
      [CommunicationType.MEETING]: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300',
      [CommunicationType.LINKEDIN]: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300',
    };
    return colors[type];
  };

  const getTypeLabel = (type: CommunicationType) => {
    const labels = {
      [CommunicationType.EMAIL]: 'Email',
      [CommunicationType.PHONE]: 'Phone Call',
      [CommunicationType.NOTE]: 'Note',
      [CommunicationType.MEETING]: 'Meeting',
      [CommunicationType.LINKEDIN]: 'LinkedIn',
    };
    return labels[type];
  };

  const getDirectionIcon = (direction: 'inbound' | 'outbound') => {
    return direction === 'outbound' ? (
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
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const stats = {
    total: communications.length,
    emails: communications.filter((c) => c.type === CommunicationType.EMAIL).length,
    calls: communications.filter((c) => c.type === CommunicationType.PHONE).length,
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
      <Tabs value={filter} onValueChange={(v) => setFilter(v as any)}>
        <TabsList>
          <TabsTrigger value="all">All ({stats.total})</TabsTrigger>
          <TabsTrigger value={CommunicationType.EMAIL}>
            Emails ({stats.emails})
          </TabsTrigger>
          <TabsTrigger value={CommunicationType.PHONE}>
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
                        {comm.direction === 'outbound' ? 'Sent' : 'Received'}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      <span>{format(new Date(comm.createdAt), 'MMM d, yyyy h:mm a')}</span>
                      {comm.createdBy && (
                        <>
                          <span>•</span>
                          <span>by {comm.createdBy}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Direction Indicator */}
                <div
                  className={`p-2 rounded-lg ${
                    comm.direction === 'outbound'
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
              {comm.type === CommunicationType.EMAIL && (
                <div className="flex items-center gap-4 pt-3 border-t border-border">
                  {comm.opened !== undefined && (
                    <div className="flex items-center gap-1 text-xs">
                      {comm.opened ? (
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
                  {comm.clicked !== undefined && comm.clicked && (
                    <div className="flex items-center gap-1 text-xs">
                      <MousePointerClick className="w-3 h-3 text-blue-600" />
                      <span className="text-blue-600 font-medium">Clicked</span>
                    </div>
                  )}
                  {comm.replied !== undefined && comm.replied && (
                    <div className="flex items-center gap-1 text-xs">
                      <CheckCircle2 className="w-3 h-3 text-purple-600" />
                      <span className="text-purple-600 font-medium">Replied</span>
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
