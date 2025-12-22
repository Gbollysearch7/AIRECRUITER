'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  Repeat,
  Plus,
  Search,
  Filter,
  MoreVertical,
  Copy,
  Edit,
  Trash2,
  Play,
  Pause,
  Users,
  Mail,
  Clock,
  TrendingUp,
  Eye,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AppLayout } from '@/components/layout/AppLayout';
import { useSequencesStore } from '@/lib/stores/useSequencesStore';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function SequencesPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { sequences, toggleSequenceActive, deleteSequence, duplicateSequence } = useSequencesStore();
  const [searchQuery, setSearchQuery] = useState('');

  const getStatusColor = (isActive: boolean) => {
    return isActive
      ? 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300'
      : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
  };

  const getPerformanceLabel = (responseRate: number) => {
    if (responseRate >= 25) return { label: 'Excellent', color: 'text-green-600' };
    if (responseRate >= 15) return { label: 'Good', color: 'text-blue-600' };
    if (responseRate >= 10) return { label: 'Average', color: 'text-yellow-600' };
    return { label: 'Needs Work', color: 'text-red-600' };
  };

  return (
    <AppLayout>
      <div className="p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Email Sequences</h1>
            <p className="text-muted-foreground">
              Automate your outreach with multi-step email sequences
            </p>
          </div>
          <Button
            className="bg-primary text-white hover:bg-primary/90"
            onClick={() => router.push('/outreach/sequences/new/edit')}
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Sequence
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                <Repeat className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{sequences.length}</p>
                <p className="text-sm text-muted-foreground">Active Sequences</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-purple-100 dark:bg-purple-950 flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {sequences.reduce((sum, seq) => sum + seq.enrolledCount, 0)}
                </p>
                <p className="text-sm text-muted-foreground">Total Enrolled</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-950 flex items-center justify-center">
                <Mail className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {sequences.reduce((sum, seq) => sum + seq.completedCount, 0)}
                </p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-orange-100 dark:bg-orange-950 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {sequences.length > 0
                    ? (sequences.reduce((sum, seq) => sum + seq.responseRate, 0) / sequences.length).toFixed(1)
                    : '0.0'}
                  %
                </p>
                <p className="text-sm text-muted-foreground">Avg Response Rate</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Search and Filter */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search sequences..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>

        {/* Sequences List */}
        <div className="space-y-4">
          {sequences
            .filter((seq) =>
              searchQuery
                ? seq.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  seq.description?.toLowerCase().includes(searchQuery.toLowerCase())
                : true
            )
            .map((sequence, idx) => {
            const performance = getPerformanceLabel(sequence.responseRate);

            return (
              <motion.div
                key={sequence.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="p-6 hover:shadow-lg transition-all glass-morphism group">
                  <div className="flex items-start gap-6">
                    {/* Icon */}
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Repeat className="w-7 h-7 text-primary" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold">{sequence.name}</h3>
                            <Badge
                              variant="secondary"
                              className={getStatusColor(sequence.isActive)}
                            >
                              {sequence.isActive ? 'Active' : 'Paused'}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {sequence.steps.length} steps
                            </Badge>
                          </div>
                          {sequence.description && (
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                              {sequence.description}
                            </p>
                          )}
                        </div>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => router.push(`/outreach/sequences/${sequence.id}/edit`)}>
                              <Eye className="w-4 h-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => router.push(`/outreach/sequences/${sequence.id}/edit`)}>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => {
                              toggleSequenceActive(sequence.id);
                              toast({
                                title: sequence.isActive ? 'Sequence paused' : 'Sequence activated',
                                description: sequence.isActive
                                  ? 'The sequence has been paused'
                                  : 'The sequence is now active',
                              });
                            }}>
                              {sequence.isActive ? (
                                <>
                                  <Pause className="w-4 h-4 mr-2" />
                                  Pause
                                </>
                              ) : (
                                <>
                                  <Play className="w-4 h-4 mr-2" />
                                  Activate
                                </>
                              )}
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => {
                              const newId = duplicateSequence(sequence.id);
                              if (newId) {
                                toast({
                                  title: 'Sequence duplicated',
                                  description: 'A copy of the sequence has been created',
                                });
                              }
                            }}>
                              <Copy className="w-4 h-4 mr-2" />
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-red-600"
                              onClick={() => {
                                deleteSequence(sequence.id);
                                toast({
                                  title: 'Sequence deleted',
                                  description: 'The sequence has been removed',
                                });
                              }}
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      {/* Sequence Steps Timeline */}
                      <div className="mb-4 p-4 bg-muted/30 rounded-lg">
                        <div className="flex items-center gap-3 overflow-x-auto pb-2">
                          {sequence.steps.map((step, stepIdx) => (
                            <div key={step.id} className="flex items-center gap-3 flex-shrink-0">
                              <div className="flex flex-col items-center">
                                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-semibold mb-1">
                                  {stepIdx + 1}
                                </div>
                                <div className="text-xs text-center max-w-[100px]">
                                  <div className="font-medium truncate">{step.name || `Step ${stepIdx + 1}`}</div>
                                  <div className="text-muted-foreground">
                                    Day {step.delayDays}
                                  </div>
                                </div>
                              </div>
                              {stepIdx < sequence.steps.length - 1 && (
                                <div className="w-8 h-0.5 bg-border mt-[-20px]" />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Metrics */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center gap-2 text-sm">
                          <Users className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <span className="font-medium">{sequence.enrolledCount}</span>
                            <span className="text-muted-foreground ml-1">enrolled</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <span className="font-medium">{sequence.completedCount}</span>
                            <span className="text-muted-foreground ml-1">completed</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-sm">
                          <Eye className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <span className="font-medium">{sequence.openRate}%</span>
                            <span className="text-muted-foreground ml-1">open rate</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-sm">
                          <TrendingUp className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <span className="font-medium">{sequence.responseRate}%</span>
                            <span className="text-muted-foreground ml-1">response rate</span>
                          </div>
                        </div>
                      </div>

                      {/* Performance & Settings */}
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">
                            {sequence.steps.length} steps over{' '}
                            {Math.max(...sequence.steps.map((s) => s.delayDays))} days
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-medium ${performance.color}`}>
                            {performance.label}
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 mt-4">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => router.push(`/outreach/sequences/${sequence.id}/edit`)}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          View Analytics
                        </Button>
                        <Button
                          size="sm"
                          className="bg-primary text-white hover:bg-primary/90"
                          onClick={() => {
                            toast({
                              title: 'Enroll candidates',
                              description: 'Select candidates from your lists to enroll in this sequence',
                            });
                            router.push(`/outreach/sequences/${sequence.id}/edit?enroll=true`);
                          }}
                        >
                          <Users className="w-4 h-4 mr-2" />
                          Enroll Candidates
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Empty State */}
        {sequences.length === 0 && (
          <Card className="p-12 text-center glass-morphism">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Repeat className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No sequences yet</h3>
            <p className="text-muted-foreground mb-6">
              Create your first email sequence to automate follow-ups
            </p>
            <Button className="bg-primary text-white hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Sequence
            </Button>
          </Card>
        )}
      </div>
    </AppLayout>
  );
}
