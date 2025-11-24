'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  List,
  Plus,
  Users,
  MoreVertical,
  Edit,
  Trash2,
  Share2,
  Calendar,
  Tag,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AppLayout } from '@/components/layout/AppLayout';
import { mockCandidateLists } from '@/lib/data/mockData';
import { useRouter } from 'next/navigation';

export default function ListsPage() {
  const router = useRouter();
  const [lists] = useState(mockCandidateLists);

  const getListIcon = (iconName?: string) => {
    // Map icon names to actual icons
    return <List className="w-5 h-5" />;
  };

  const getColorClass = (color?: string) => {
    const colorMap: Record<string, string> = {
      blue: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
      purple: 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300',
      orange: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300',
      green: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',
    };
    return colorMap[color || 'blue'] || colorMap.blue;
  };

  return (
    <AppLayout>
      <div className="p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Lists</h1>
            <p className="text-muted-foreground">
              Organize candidates into lists for better tracking and outreach
            </p>
          </div>
          <Button className="bg-primary text-white hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Create List
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                <List className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{lists.length}</p>
                <p className="text-sm text-muted-foreground">Total Lists</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-950 flex items-center justify-center">
                <Users className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {lists.reduce((sum, list) => sum + list.candidateIds.length, 0)}
                </p>
                <p className="text-sm text-muted-foreground">Total Candidates</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-purple-100 dark:bg-purple-950 flex items-center justify-center">
                <Share2 className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {lists.filter((list) => list.isShared).length}
                </p>
                <p className="text-sm text-muted-foreground">Shared Lists</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Lists Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lists.map((list, idx) => (
            <motion.div
              key={list.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="p-6 hover:shadow-lg transition-all cursor-pointer glass-morphism group">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getColorClass(list.color)}`}>
                    {getListIcon(list.icon)}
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
                        <Edit className="w-4 h-4 mr-2" />
                        Edit List
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Share2 className="w-4 h-4 mr-2" />
                        Share
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <h3 className="text-lg font-semibold mb-2">{list.name}</h3>
                {list.description && (
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {list.description}
                  </p>
                )}

                {/* Stats */}
                <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{list.candidateIds.length} candidates</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(list.updatedAt).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Tags */}
                {list.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {list.tags.slice(0, 3).map((tag, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {list.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{list.tags.length - 3}
                      </Badge>
                    )}
                  </div>
                )}

                {/* Shared Status */}
                {list.isShared && (
                  <div className="flex items-center gap-2 pt-4 border-t border-border">
                    <Share2 className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      Shared with {list.sharedWith?.length || 0} team members
                    </span>
                  </div>
                )}

                {/* View List Button */}
                <Button
                  variant="outline"
                  className="w-full mt-4"
                  onClick={() => router.push(`/lists/${list.id}`)}
                >
                  View List
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {lists.length === 0 && (
          <Card className="p-12 text-center glass-morphism">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <List className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No lists yet</h3>
            <p className="text-muted-foreground mb-6">
              Create your first list to organize candidates
            </p>
            <Button className="bg-primary text-white hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Create Your First List
            </Button>
          </Card>
        )}
      </div>
    </AppLayout>
  );
}
