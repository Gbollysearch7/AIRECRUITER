'use client';

import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MessageSquare,
  Video,
  UserPlus,
  Edit,
  Calendar,
  Send,
  Eye,
  Reply,
  CheckCircle2,
  Clock,
  ArrowRight,
  FileText,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TimelineEvent, TimelineEventType } from '@/lib/types/outreach';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface ActivityTimelineProps {
  events: TimelineEvent[];
  showAll?: boolean;
  maxItems?: number;
}

export function ActivityTimeline({
  events,
  showAll = true,
  maxItems = 10,
}: ActivityTimelineProps) {
  const getEventIcon = (type: TimelineEventType) => {
    const icons = {
      [TimelineEventType.CREATED]: <UserPlus className="w-4 h-4" />,
      [TimelineEventType.EMAIL_SENT]: <Send className="w-4 h-4" />,
      [TimelineEventType.EMAIL_OPENED]: <Eye className="w-4 h-4" />,
      [TimelineEventType.EMAIL_CLICKED]: <Mail className="w-4 h-4" />,
      [TimelineEventType.EMAIL_REPLIED]: <Reply className="w-4 h-4" />,
      [TimelineEventType.CALL_SCHEDULED]: <Calendar className="w-4 h-4" />,
      [TimelineEventType.CALL_COMPLETED]: <Phone className="w-4 h-4" />,
      [TimelineEventType.MEETING_SCHEDULED]: <Calendar className="w-4 h-4" />,
      [TimelineEventType.MEETING_COMPLETED]: <Video className="w-4 h-4" />,
      [TimelineEventType.NOTE_ADDED]: <MessageSquare className="w-4 h-4" />,
      [TimelineEventType.STAGE_CHANGED]: <ArrowRight className="w-4 h-4" />,
      [TimelineEventType.LIST_ADDED]: <FileText className="w-4 h-4" />,
      [TimelineEventType.PROFILE_UPDATED]: <Edit className="w-4 h-4" />,
    };
    return icons[type];
  };

  const getEventColor = (type: TimelineEventType) => {
    const colors = {
      [TimelineEventType.CREATED]: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
      [TimelineEventType.EMAIL_SENT]: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
      [TimelineEventType.EMAIL_OPENED]: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',
      [TimelineEventType.EMAIL_CLICKED]: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300',
      [TimelineEventType.EMAIL_REPLIED]: 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300',
      [TimelineEventType.CALL_SCHEDULED]: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300',
      [TimelineEventType.CALL_COMPLETED]: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',
      [TimelineEventType.MEETING_SCHEDULED]: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300',
      [TimelineEventType.MEETING_COMPLETED]: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
      [TimelineEventType.NOTE_ADDED]: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300',
      [TimelineEventType.STAGE_CHANGED]: 'bg-pink-100 text-pink-700 dark:bg-pink-950 dark:text-pink-300',
      [TimelineEventType.LIST_ADDED]: 'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300',
      [TimelineEventType.PROFILE_UPDATED]: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
    };
    return colors[type];
  };

  const sortedEvents = [...events].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const displayedEvents = showAll ? sortedEvents : sortedEvents.slice(0, maxItems);

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold mb-1">Activity Timeline</h3>
        <p className="text-sm text-muted-foreground">
          {events.length} total activities
        </p>
      </div>

      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />

        {/* Timeline Events */}
        <div className="space-y-4">
          {displayedEvents.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="relative pl-16"
            >
              {/* Icon */}
              <div
                className={cn(
                  'absolute left-0 w-12 h-12 rounded-full flex items-center justify-center border-4 border-background',
                  getEventColor(event.type)
                )}
              >
                {getEventIcon(event.type)}
              </div>

              {/* Content */}
              <Card className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm mb-1">{event.title}</h4>
                    {event.description && (
                      <p className="text-sm text-muted-foreground">{event.description}</p>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground whitespace-nowrap ml-4">
                    {format(new Date(event.timestamp), 'MMM d, h:mm a')}
                  </div>
                </div>

                {/* Metadata */}
                <div className="flex items-center gap-2 mt-3 flex-wrap">
                  {event.actor && (
                    <Badge variant="secondary" className="text-xs">
                      {event.actor}
                    </Badge>
                  )}
                  {event.metadata && Object.keys(event.metadata).length > 0 && (
                    <>
                      {event.metadata.from && (
                        <Badge variant="outline" className="text-xs">
                          From: {event.metadata.from}
                        </Badge>
                      )}
                      {event.metadata.to && (
                        <Badge variant="outline" className="text-xs">
                          To: {event.metadata.to}
                        </Badge>
                      )}
                      {event.metadata.subject && (
                        <Badge variant="outline" className="text-xs">
                          {event.metadata.subject}
                        </Badge>
                      )}
                      {event.metadata.duration && (
                        <Badge variant="outline" className="text-xs">
                          {event.metadata.duration} min
                        </Badge>
                      )}
                      {event.metadata.listName && (
                        <Badge variant="outline" className="text-xs">
                          {event.metadata.listName}
                        </Badge>
                      )}
                    </>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Show More Indicator */}
        {!showAll && events.length > maxItems && (
          <div className="relative pl-16 mt-4">
            <div className="absolute left-0 w-12 h-12 rounded-full flex items-center justify-center border-4 border-background bg-muted">
              <Clock className="w-4 h-4 text-muted-foreground" />
            </div>
            <Card className="p-4 text-center">
              <p className="text-sm text-muted-foreground">
                {events.length - maxItems} more activities
              </p>
            </Card>
          </div>
        )}

        {/* Empty State */}
        {events.length === 0 && (
          <Card className="p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No activity yet</h3>
            <p className="text-sm text-muted-foreground">
              Activity will appear here as you interact with this candidate
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
