'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  Send,
  Plus,
  Search,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Play,
  Pause,
  Users,
  Mail,
  Eye,
  TrendingUp,
  CheckCircle2,
  Clock,
  AlertCircle,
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
import { AppLayout } from '@/components/layout/AppLayout';
import { CampaignStatus } from '@/lib/types/outreach';
import { useCampaignsStore } from '@/lib/stores/useCampaignsStore';
import { CreateCampaignModal } from '@/components/campaigns/CreateCampaignModal';
import { toast } from 'sonner';

export default function CampaignsPage() {
  const { campaigns, launchCampaign, pauseCampaign, resumeCampaign, deleteCampaign } = useCampaignsStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const getStatusConfig = (status: CampaignStatus) => {
    const configs = {
      [CampaignStatus.DRAFT]: {
        color: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
        icon: <Edit className="w-3 h-3" />,
      },
      [CampaignStatus.SCHEDULED]: {
        color: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
        icon: <Clock className="w-3 h-3" />,
      },
      [CampaignStatus.ACTIVE]: {
        color: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',
        icon: <Play className="w-3 h-3" />,
      },
      [CampaignStatus.PAUSED]: {
        color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300',
        icon: <Pause className="w-3 h-3" />,
      },
      [CampaignStatus.COMPLETED]: {
        color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
        icon: <CheckCircle2 className="w-3 h-3" />,
      },
      [CampaignStatus.FAILED]: {
        color: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300',
        icon: <AlertCircle className="w-3 h-3" />,
      },
    };
    return configs[status];
  };

  const getStatusLabel = (status: CampaignStatus) => {
    const labels = {
      [CampaignStatus.DRAFT]: 'Draft',
      [CampaignStatus.SCHEDULED]: 'Scheduled',
      [CampaignStatus.ACTIVE]: 'Active',
      [CampaignStatus.PAUSED]: 'Paused',
      [CampaignStatus.COMPLETED]: 'Completed',
      [CampaignStatus.FAILED]: 'Failed',
    };
    return labels[status];
  };

  const getPerformanceLabel = (sent: number, opened: number, replied: number) => {
    const openRate = sent > 0 ? (opened / sent) * 100 : 0;
    const responseRate = sent > 0 ? (replied / sent) * 100 : 0;
    const avgScore = (openRate + responseRate) / 2;

    if (avgScore >= 40) return { label: 'Excellent', color: 'text-green-600' };
    if (avgScore >= 25) return { label: 'Good', color: 'text-blue-600' };
    if (avgScore >= 15) return { label: 'Fair', color: 'text-yellow-600' };
    return { label: 'Poor', color: 'text-red-600' };
  };

  return (
    <AppLayout>
      <div className="p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Outreach Campaigns</h1>
            <p className="text-muted-foreground">
              Manage and track your email outreach campaigns
            </p>
          </div>
          <Button
            className="bg-primary text-white hover:bg-primary/90"
            onClick={() => setShowCreateModal(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Campaign
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                <Send className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{campaigns.length}</p>
                <p className="text-sm text-muted-foreground">Total Campaigns</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-purple-100 dark:bg-purple-950 flex items-center justify-center">
                <Mail className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {campaigns.reduce((sum, c) => sum + c.analytics.sent, 0)}
                </p>
                <p className="text-sm text-muted-foreground">Emails Sent</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-950 flex items-center justify-center">
                <Eye className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {campaigns.reduce((sum, c) => sum + c.analytics.opened, 0)}
                </p>
                <p className="text-sm text-muted-foreground">Opened</p>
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
                  {campaigns.reduce((sum, c) => sum + c.analytics.replied, 0)}
                </p>
                <p className="text-sm text-muted-foreground">Replies</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Search and Filter */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search campaigns..."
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

        {/* Campaigns List */}
        <div className="space-y-4">
          {campaigns.map((campaign, idx) => {
            const statusConfig = getStatusConfig(campaign.status as CampaignStatus);
            const performance = getPerformanceLabel(
              campaign.analytics.sent,
              campaign.analytics.opened,
              campaign.analytics.replied
            );
            const openRate =
              campaign.analytics.sent > 0
                ? ((campaign.analytics.opened / campaign.analytics.sent) * 100).toFixed(1)
                : '0.0';
            const responseRate =
              campaign.analytics.sent > 0
                ? ((campaign.analytics.replied / campaign.analytics.sent) * 100).toFixed(1)
                : '0.0';

            return (
              <motion.div
                key={campaign.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="p-6 hover:shadow-lg transition-all glass-morphism group">
                  <div className="flex items-start gap-6">
                    {/* Icon */}
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Send className="w-7 h-7 text-primary" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold">{campaign.name}</h3>
                            <Badge variant="secondary" className={statusConfig.color}>
                              <span className="flex items-center gap-1">
                                {statusConfig.icon}
                                {getStatusLabel(campaign.status as CampaignStatus)}
                              </span>
                            </Badge>
                          </div>
                          {campaign.description && (
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                              {campaign.description}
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
                            <DropdownMenuItem>
                              <Eye className="w-4 h-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            {campaign.status === CampaignStatus.ACTIVE ? (
                              <DropdownMenuItem onClick={() => {
                                pauseCampaign(campaign.id);
                                toast.success(`Campaign "${campaign.name}" paused`);
                              }}>
                                <Pause className="w-4 h-4 mr-2" />
                                Pause Campaign
                              </DropdownMenuItem>
                            ) : campaign.status === CampaignStatus.PAUSED ? (
                              <DropdownMenuItem onClick={() => {
                                resumeCampaign(campaign.id);
                                toast.success(`Campaign "${campaign.name}" resumed`);
                              }}>
                                <Play className="w-4 h-4 mr-2" />
                                Resume Campaign
                              </DropdownMenuItem>
                            ) : null}
                            <DropdownMenuItem
                              className="text-red-600"
                              onClick={() => setDeleteConfirmId(campaign.id)}
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      {/* Campaign Details */}
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4 p-4 bg-muted/30 rounded-lg">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Template</p>
                          <p className="text-sm font-medium truncate">
                            {campaign.template?.name || 'No template'}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Target List</p>
                          <p className="text-sm font-medium truncate">
                            {campaign.targetList?.name || 'No list'}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Created</p>
                          <p className="text-sm font-medium">
                            {new Date(campaign.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      {/* Metrics */}
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                        <div className="flex items-center gap-2 text-sm">
                          <Users className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <span className="font-medium">{campaign.analytics.total}</span>
                            <span className="text-muted-foreground ml-1">total</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-sm">
                          <Send className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <span className="font-medium">{campaign.analytics.sent}</span>
                            <span className="text-muted-foreground ml-1">sent</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-sm">
                          <Eye className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <span className="font-medium">{campaign.analytics.opened}</span>
                            <span className="text-muted-foreground ml-1">opened</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-sm">
                          <TrendingUp className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <span className="font-medium">{campaign.analytics.replied}</span>
                            <span className="text-muted-foreground ml-1">replied</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-sm">
                          <AlertCircle className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <span className="font-medium">{campaign.analytics.bounced}</span>
                            <span className="text-muted-foreground ml-1">bounced</span>
                          </div>
                        </div>
                      </div>

                      {/* Performance */}
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div className="flex items-center gap-6 text-sm">
                          <div>
                            <span className="text-muted-foreground">Open Rate: </span>
                            <span className="font-semibold">{openRate}%</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Response Rate: </span>
                            <span className="font-semibold">{responseRate}%</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-medium ${performance.color}`}>
                            {performance.label} Performance
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 mt-4">
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4 mr-2" />
                          View Analytics
                        </Button>
                        {campaign.status === CampaignStatus.DRAFT && (
                          <Button
                            size="sm"
                            className="bg-primary text-white hover:bg-primary/90"
                            onClick={() => {
                              launchCampaign(campaign.id);
                              toast.success(`Campaign "${campaign.name}" launched!`);
                            }}
                          >
                            <Play className="w-4 h-4 mr-2" />
                            Launch Campaign
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Empty State */}
        {campaigns.length === 0 && (
          <Card className="p-12 text-center glass-morphism">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Send className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No campaigns yet</h3>
            <p className="text-muted-foreground mb-6">
              Create your first campaign to start reaching out to candidates
            </p>
            <Button
              className="bg-primary text-white hover:bg-primary/90"
              onClick={() => setShowCreateModal(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Campaign
            </Button>
          </Card>
        )}
      </div>

      {/* Create Campaign Modal */}
      <CreateCampaignModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteConfirmId} onOpenChange={() => setDeleteConfirmId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Campaign?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this campaign and all its analytics data.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-600 hover:bg-red-700"
              onClick={() => {
                if (deleteConfirmId) {
                  const campaign = campaigns.find((c) => c.id === deleteConfirmId);
                  deleteCampaign(deleteConfirmId);
                  toast.success(`Campaign "${campaign?.name}" deleted`);
                  setDeleteConfirmId(null);
                }
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AppLayout>
  );
}
