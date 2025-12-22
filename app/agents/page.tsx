'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  Play,
  Pause,
  Trash2,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Users,
  Search,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAgentsStore } from '@/lib/stores/useAgentsStore';
import { CreateAgentModal } from '@/components/agents/CreateAgentModal';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export default function AgentsPage() {
  const { agents, pauseAgent, resumeAgent, deleteAgent } = useAgentsStore();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300';
      case 'paused':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300';
      case 'stopped':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-950 dark:text-gray-300';
      default:
        return '';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle2 className="w-4 h-4" />;
      case 'paused':
        return <AlertCircle className="w-4 h-4" />;
      case 'stopped':
        return <Clock className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const handlePauseResume = (agent: { id: string; status: string; name: string }) => {
    if (agent.status === 'active') {
      pauseAgent(agent.id);
      toast.success(`Agent "${agent.name}" paused`);
    } else {
      resumeAgent(agent.id);
      toast.success(`Agent "${agent.name}" resumed`);
    }
  };

  const handleDelete = (id: string) => {
    const agent = agents.find((a) => a.id === id);
    deleteAgent(id);
    toast.success(`Agent "${agent?.name}" deleted`);
    setDeleteConfirmId(null);
  };

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                AI <span className="text-primary">Agents</span>
              </h1>
              <p className="text-muted-foreground">
                Autonomous agents working 24/7 to find the perfect candidates
              </p>
            </div>
            <Button
              className="bg-primary text-white hover:bg-primary/90"
              onClick={() => setShowCreateModal(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Agent
            </Button>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-white">
                <Bot className="w-5 h-5" />
              </div>
              <Badge variant="secondary">
                {agents.filter((a) => a.status === 'active').length > 0 ? 'Active' : 'None'}
              </Badge>
            </div>
            <p className="text-3xl font-bold mb-1">{agents.length}</p>
            <p className="text-sm text-muted-foreground">Total Agents</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-950 flex items-center justify-center text-green-600">
                <Users className="w-5 h-5" />
              </div>
            </div>
            <p className="text-3xl font-bold mb-1">
              {agents.reduce((sum, a) => sum + a.profilesFound, 0)}
            </p>
            <p className="text-sm text-muted-foreground">Profiles Found</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center text-blue-600">
                <Search className="w-5 h-5" />
              </div>
            </div>
            <p className="text-3xl font-bold mb-1">
              {agents.filter((a) => a.status === 'active').length}
            </p>
            <p className="text-sm text-muted-foreground">Active Agents</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-950 flex items-center justify-center text-purple-600">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
            <p className="text-3xl font-bold mb-1">
              {agents.filter((a) => a.status === 'paused').length}
            </p>
            <p className="text-sm text-muted-foreground">Paused Agents</p>
          </Card>
        </motion.div>

        {/* Agents List */}
        <div className="space-y-4">
          {agents.map((agent, index) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center text-white">
                      <Bot className="w-6 h-6" />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-semibold">{agent.name}</h3>
                        <Badge className={getStatusColor(agent.status)}>
                          <span className="flex items-center gap-1">
                            {getStatusIcon(agent.status)}
                            {agent.status.charAt(0).toUpperCase() + agent.status.slice(1)}
                          </span>
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{agent.description}</p>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        {agent.lastRun && (
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            Last run: {new Date(agent.lastRun).toLocaleTimeString()}
                          </div>
                        )}
                        {agent.nextRun && (
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            Next run: {new Date(agent.nextRun).toLocaleTimeString()}
                          </div>
                        )}
                        <Badge variant="outline" className="text-xs">
                          {agent.frequency}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-3">
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">{agent.profilesFound}</p>
                      <p className="text-xs text-muted-foreground">profiles found</p>
                    </div>

                    <div className="flex items-center gap-2">
                      {agent.status === 'active' ? (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handlePauseResume(agent)}
                        >
                          <Pause className="w-3 h-3 mr-1" />
                          Pause
                        </Button>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          className="bg-primary text-white hover:bg-primary/90"
                          onClick={() => handlePauseResume(agent)}
                        >
                          <Play className="w-3 h-3 mr-1" />
                          Resume
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setDeleteConfirmId(agent.id)}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Query Display */}
                <div className="mt-4 pt-4 border-t border-border/50">
                  <p className="text-sm text-muted-foreground mb-2">Search Query:</p>
                  <div className="px-3 py-2 rounded-lg bg-secondary/50 text-sm font-mono">
                    {agent.query}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {agents.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="p-12 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Bot className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Create Your First Agent</h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Set up an AI agent to automatically search for candidates 24/7
              </p>
              <Button
                size="lg"
                className="bg-primary text-white hover:bg-primary/90"
                onClick={() => setShowCreateModal(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Create New Agent
              </Button>
            </Card>
          </motion.div>
        )}
      </div>

      {/* Create Agent Modal */}
      <CreateAgentModal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteConfirmId} onOpenChange={() => setDeleteConfirmId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Agent?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this agent and stop all scheduled searches. This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-600 hover:bg-red-700"
              onClick={() => deleteConfirmId && handleDelete(deleteConfirmId)}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AppLayout>
  );
}
