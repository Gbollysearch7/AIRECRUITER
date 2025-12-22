'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  Mail,
  Plus,
  Search,
  Filter,
  MoreVertical,
  Copy,
  Edit,
  Trash2,
  TrendingUp,
  Eye,
  Send,
  BarChart3,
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
import { TEMPLATE_CATEGORY_LABELS, TemplateCategory } from '@/lib/types/outreach';
import { useTemplatesStore } from '@/lib/stores/useTemplatesStore';
import { CreateTemplateModal } from '@/components/templates/CreateTemplateModal';
import { toast } from 'sonner';

export default function TemplatesPage() {
  const { templates, deleteTemplate, duplicateTemplate } = useTemplatesStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const getCategoryColor = (category: TemplateCategory) => {
    const colorMap: Record<TemplateCategory, string> = {
      [TemplateCategory.INITIAL_OUTREACH]: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
      [TemplateCategory.FOLLOW_UP]: 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300',
      [TemplateCategory.INTERVIEW_REQUEST]: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',
      [TemplateCategory.OFFER]: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
      [TemplateCategory.REJECTION]: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300',
      [TemplateCategory.RE_ENGAGEMENT]: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300',
      [TemplateCategory.CUSTOM]: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
    };
    return colorMap[category];
  };

  const getPerformanceLabel = (openRate: number, responseRate: number) => {
    const avgScore = (openRate + responseRate) / 2;
    if (avgScore >= 60) return { label: 'High Performance', color: 'text-green-600' };
    if (avgScore >= 40) return { label: 'Good', color: 'text-yellow-600' };
    return { label: 'Needs Improvement', color: 'text-red-600' };
  };

  return (
    <AppLayout>
      <div className="p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Email Templates</h1>
            <p className="text-muted-foreground">
              Create and manage email templates for your outreach campaigns
            </p>
          </div>
          <Button
            className="bg-primary text-white hover:bg-primary/90"
            onClick={() => setShowCreateModal(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Template
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                <Mail className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{templates.length}</p>
                <p className="text-sm text-muted-foreground">Total Templates</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-950 flex items-center justify-center">
                <Send className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {templates.reduce((sum, t) => sum + t.usageCount, 0)}
                </p>
                <p className="text-sm text-muted-foreground">Total Sent</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-purple-100 dark:bg-purple-950 flex items-center justify-center">
                <Eye className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {templates.length > 0
                    ? (templates.reduce((sum, t) => sum + t.openRate, 0) / templates.length).toFixed(1)
                    : '0.0'}
                  %
                </p>
                <p className="text-sm text-muted-foreground">Avg Open Rate</p>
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
                  {templates.length > 0
                    ? (templates.reduce((sum, t) => sum + t.responseRate, 0) / templates.length).toFixed(1)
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
              placeholder="Search templates..."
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

        {/* Templates List */}
        <div className="space-y-4">
          {templates.map((template, idx) => {
            const performance = getPerformanceLabel(template.openRate, template.responseRate);

            return (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="p-6 hover:shadow-lg transition-all glass-morphism group">
                  <div className="flex items-start gap-6">
                    {/* Icon */}
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-7 h-7 text-primary" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold">{template.name}</h3>
                            <Badge
                              variant="secondary"
                              className={getCategoryColor(template.category)}
                            >
                              {TEMPLATE_CATEGORY_LABELS[template.category]}
                            </Badge>
                            {template.isShared && (
                              <Badge variant="outline" className="text-xs">
                                Shared
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm font-medium text-muted-foreground mb-1">
                            Subject: {template.subject}
                          </p>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {template.body.substring(0, 150)}...
                          </p>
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
                              Preview
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => {
                              duplicateTemplate(template.id);
                              toast.success(`Template duplicated successfully`);
                            }}>
                              <Copy className="w-4 h-4 mr-2" />
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-red-600"
                              onClick={() => setDeleteConfirmId(template.id)}
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      {/* Metrics */}
                      <div className="flex items-center gap-6 mb-4">
                        <div className="flex items-center gap-2 text-sm">
                          <Send className="w-4 h-4 text-muted-foreground" />
                          <span className="font-medium">{template.usageCount}</span>
                          <span className="text-muted-foreground">sent</span>
                        </div>

                        <div className="flex items-center gap-2 text-sm">
                          <Eye className="w-4 h-4 text-muted-foreground" />
                          <span className="font-medium">{template.openRate}%</span>
                          <span className="text-muted-foreground">open rate</span>
                        </div>

                        <div className="flex items-center gap-2 text-sm">
                          <TrendingUp className="w-4 h-4 text-muted-foreground" />
                          <span className="font-medium">{template.responseRate}%</span>
                          <span className="text-muted-foreground">response rate</span>
                        </div>

                        <div className="flex items-center gap-2 text-sm ml-auto">
                          <BarChart3 className="w-4 h-4" />
                          <span className={`font-medium ${performance.color}`}>
                            {performance.label}
                          </span>
                        </div>
                      </div>

                      {/* Variables */}
                      {template.variables.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          <span className="text-xs text-muted-foreground">Variables:</span>
                          {template.variables.slice(0, 5).map((variable) => (
                            <Badge
                              key={variable.key}
                              variant="outline"
                              className="text-xs font-mono"
                            >
                              {`{{${variable.key}}}`}
                            </Badge>
                          ))}
                          {template.variables.length > 5 && (
                            <Badge variant="outline" className="text-xs">
                              +{template.variables.length - 5} more
                            </Badge>
                          )}
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4 mr-2" />
                          Preview
                        </Button>
                        <Button size="sm" className="bg-primary text-white hover:bg-primary/90">
                          <Send className="w-4 h-4 mr-2" />
                          Use Template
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
        {templates.length === 0 && (
          <Card className="p-12 text-center glass-morphism">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No templates yet</h3>
            <p className="text-muted-foreground mb-6">
              Create your first email template to start outreach
            </p>
            <Button
              className="bg-primary text-white hover:bg-primary/90"
              onClick={() => setShowCreateModal(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Template
            </Button>
          </Card>
        )}
      </div>

      {/* Create Template Modal */}
      <CreateTemplateModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteConfirmId} onOpenChange={() => setDeleteConfirmId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Template?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this template. Any campaigns using this template
              will need to select a different one. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-600 hover:bg-red-700"
              onClick={() => {
                if (deleteConfirmId) {
                  const template = templates.find((t) => t.id === deleteConfirmId);
                  deleteTemplate(deleteConfirmId);
                  toast.success(`Template "${template?.name}" deleted`);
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
