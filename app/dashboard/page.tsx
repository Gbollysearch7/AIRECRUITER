'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Sparkles,
  Users,
  Bot,
  ArrowRight,
  Zap,
  Brain,
  CreditCard,
  History,
  BarChart3,
  ListChecks,
  Layers,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { AppLayout } from '@/components/layout/AppLayout';
import { useRouter } from 'next/navigation';
import { useUsageStore } from '@/lib/stores/useUsageStore';
import { useListsStore } from '@/lib/stores/useListsStore';
import { usePipelineStore } from '@/lib/stores/usePipelineStore';

export default function DashboardPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const {
    totalSearches,
    searchesThisMonth,
    creditsRemaining,
    creditsUsedThisMonth,
    monthlyCreditsLimit,
    totalCandidatesFound,
    searchHistory,
    getUsagePercentage,
  } = useUsageStore();

  const { lists } = useListsStore();
  const { candidates: pipelineCandidates } = usePipelineStore();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  // Search suggestions
  const searchSuggestions = [
    'Senior React developers in San Francisco',
    'AI/ML engineers with startup experience',
    'Product designers with B2B SaaS background',
  ];

  // Stats cards data
  const statsCards = [
    {
      label: 'Searches This Month',
      value: searchesThisMonth,
      icon: Search,
      bgColor: 'bg-blue-100 dark:bg-blue-950',
      textColor: 'text-blue-600',
    },
    {
      label: 'Credits Remaining',
      value: creditsRemaining,
      total: monthlyCreditsLimit,
      icon: CreditCard,
      bgColor: 'bg-green-100 dark:bg-green-950',
      textColor: 'text-green-600',
      showProgress: true,
    },
    {
      label: 'Candidates Found',
      value: totalCandidatesFound,
      icon: Users,
      bgColor: 'bg-purple-100 dark:bg-purple-950',
      textColor: 'text-purple-600',
    },
    {
      label: 'In Pipeline',
      value: pipelineCandidates.length,
      icon: Layers,
      bgColor: 'bg-orange-100 dark:bg-orange-950',
      textColor: 'text-orange-600',
    },
  ];

  // Format time ago
  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">
            Welcome back
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Find top passive candidates your competitors can't reach
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {statsCards.map((stat) => (
            <Card key={stat.label} className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg ${stat.bgColor} flex items-center justify-center ${stat.textColor}`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                {stat.showProgress && (
                  <Badge variant="secondary" className="text-xs">
                    {getUsagePercentage()}% used
                  </Badge>
                )}
              </div>
              <p className="text-2xl sm:text-3xl font-bold mb-1">
                {stat.value.toLocaleString()}
                {stat.total && (
                  <span className="text-sm font-normal text-muted-foreground">
                    /{stat.total}
                  </span>
                )}
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
              {stat.showProgress && (
                <Progress
                  value={getUsagePercentage()}
                  className="mt-3 h-2"
                />
              )}
            </Card>
          ))}
        </motion.div>

        {/* Main Search Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-6 sm:p-8 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Brain className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold">AI-Powered Search</h2>
                  <p className="text-sm text-muted-foreground">
                    Describe your ideal candidate naturally
                  </p>
                </div>
              </div>
              <Badge variant="secondary" className="self-start sm:ml-auto bg-primary/10 text-primary">
                <Sparkles className="w-3 h-3 mr-1" />
                Semantic Search
              </Badge>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Try: Senior React engineers who worked at FAANG..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  className="pl-12 h-14 text-base border-2 focus-visible:ring-primary"
                />
              </div>
              <Button
                size="lg"
                onClick={handleSearch}
                className="h-14 px-8 bg-primary text-white hover:bg-primary/90 text-base"
              >
                <Search className="w-5 h-5 mr-2" />
                Search Candidates
              </Button>
            </div>

            {/* Quick Search Suggestions */}
            <div className="mt-6 space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Quick searches:</p>
              <div className="flex flex-wrap gap-2">
                {searchSuggestions.map((search, idx) => (
                  <Button
                    key={idx}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSearchQuery(search);
                      router.push(`/search?q=${encodeURIComponent(search)}`);
                    }}
                    className="text-xs h-8"
                  >
                    <Sparkles className="w-3 h-3 mr-1 text-primary" />
                    {search}
                  </Button>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Searches */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="lg:col-span-2"
          >
            <Card>
              <div className="p-4 sm:p-6 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <History className="w-5 h-5 text-muted-foreground" />
                  <h3 className="text-lg font-semibold">Recent Searches</h3>
                </div>
                <Badge variant="secondary">{searchHistory.length} searches</Badge>
              </div>
              {searchHistory.length > 0 ? (
                <div className="divide-y divide-border">
                  {searchHistory.slice(0, 5).map((item, idx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + idx * 0.05 }}
                      className="p-4 sm:p-6 hover:bg-accent/5 transition-colors cursor-pointer"
                      onClick={() => router.push(`/search?q=${encodeURIComponent(item.query)}`)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Search className="w-5 h-5 text-primary" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium truncate">{item.query}</p>
                            <p className="text-sm text-muted-foreground">
                              {item.resultsCount} candidates found
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-muted-foreground hidden sm:block">
                            {formatTimeAgo(item.timestamp)}
                          </span>
                          <Button variant="ghost" size="sm">
                            <ArrowRight className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Search className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">No searches yet</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Start searching to see your history here
                  </p>
                  <Button onClick={() => router.push('/search')} className="bg-primary text-white">
                    <Search className="w-4 h-4 mr-2" />
                    Start Searching
                  </Button>
                </div>
              )}
            </Card>
          </motion.div>

          {/* Right Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* Usage Overview */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-5 h-5 text-primary" />
                <h3 className="font-semibold">Usage Overview</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Credits Used</span>
                    <span className="font-medium">{creditsUsedThisMonth}/{monthlyCreditsLimit}</span>
                  </div>
                  <Progress value={getUsagePercentage()} className="h-2" />
                </div>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <p className="text-2xl font-bold">{totalSearches}</p>
                    <p className="text-xs text-muted-foreground">Total Searches</p>
                  </div>
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <p className="text-2xl font-bold">{lists.length}</p>
                    <p className="text-xs text-muted-foreground">Saved Lists</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card>
              <div className="p-4 border-b border-border">
                <h3 className="font-semibold">Quick Actions</h3>
              </div>
              <div className="p-4 space-y-2">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => router.push('/search')}
                >
                  <Search className="w-4 h-4 mr-2" />
                  New Search
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => router.push('/lists')}
                >
                  <ListChecks className="w-4 h-4 mr-2" />
                  View Lists ({lists.length})
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => router.push('/pipeline')}
                >
                  <Layers className="w-4 h-4 mr-2" />
                  View Pipeline ({pipelineCandidates.length})
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => router.push('/agents')}
                >
                  <Bot className="w-4 h-4 mr-2" />
                  AI Agents
                </Button>
              </div>
            </Card>

            {/* Upgrade Card - Shows when usage is high */}
            {getUsagePercentage() > 70 && (
              <Card className="p-6 bg-gradient-to-br from-primary/10 to-transparent border-primary/20">
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold">Running Low on Credits</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  You've used {getUsagePercentage()}% of your monthly credits. Upgrade for unlimited searches.
                </p>
                <Button className="w-full bg-primary text-white">
                  Upgrade Plan
                </Button>
              </Card>
            )}
          </motion.div>
        </div>
      </div>
    </AppLayout>
  );
}
