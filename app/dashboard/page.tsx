'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Users,
  ArrowRight,
  Zap,
  CreditCard,
  History,
  BarChart3,
  ListChecks,
  Layers,
  TrendingUp,
  Clock,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { AppLayout } from '@/components/layout/AppLayout';
import { useRouter } from 'next/navigation';
import { useUsageStore } from '@/lib/stores/useUsageStore';
import { useListsStore } from '@/lib/stores/useListsStore';
import { usePipelineStore } from '@/lib/stores/usePipelineStore';

export default function DashboardPage() {
  const router = useRouter();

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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const usagePercentage = getUsagePercentage();

  return (
    <AppLayout>
      <div className="min-h-screen">
        {/* Subtle gradient background */}
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-primary/5 via-transparent to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-accent/5 via-transparent to-transparent rounded-full blur-3xl" />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="p-6 lg:p-10 max-w-[1600px] mx-auto"
        >
          {/* Header Section */}
          <motion.header variants={itemVariants} className="mb-10">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
              <div>
                <motion.p
                  className="text-sm font-medium text-primary mb-2 tracking-wide uppercase"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Dashboard
                </motion.p>
                <h1 className="text-4xl lg:text-5xl font-bold tracking-tight font-clash">
                  Welcome back
                </h1>
                <p className="text-muted-foreground mt-2 text-lg">
                  Find exceptional talent before anyone else.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border/50">
                  <div className={`w-2 h-2 rounded-full ${usagePercentage > 80 ? 'bg-orange-500' : 'bg-emerald-500'} animate-pulse`} />
                  <span className="text-sm font-medium">{creditsRemaining} credits left</span>
                </div>
              </div>
            </div>
          </motion.header>

          {/* Stats Grid - Bento Style */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {/* Searches This Month */}
            <Card className="group relative overflow-hidden p-6 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 bg-gradient-to-br from-card to-card/80 border-border/50">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-500/10 to-transparent rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-700" />
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center">
                    <Search className="w-6 h-6 text-blue-500" />
                  </div>
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="text-4xl font-bold font-clash tracking-tight">{searchesThisMonth}</p>
                <p className="text-sm text-muted-foreground mt-1">Searches this month</p>
              </div>
            </Card>

            {/* Credits Remaining */}
            <Card className="group relative overflow-hidden p-6 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 bg-gradient-to-br from-card to-card/80 border-border/50">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-700" />
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-emerald-500" />
                  </div>
                  <Badge variant="secondary" className="text-xs font-medium">
                    {usagePercentage}% used
                  </Badge>
                </div>
                <p className="text-4xl font-bold font-clash tracking-tight">
                  {creditsRemaining}
                  <span className="text-lg text-muted-foreground font-normal">/{monthlyCreditsLimit}</span>
                </p>
                <Progress value={usagePercentage} className="mt-3 h-1.5" />
                <p className="text-sm text-muted-foreground mt-2">Credits remaining</p>
              </div>
            </Card>

            {/* Candidates Found */}
            <Card className="group relative overflow-hidden p-6 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 bg-gradient-to-br from-card to-card/80 border-border/50">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-violet-500/10 to-transparent rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-700" />
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-violet-500/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-violet-500" />
                  </div>
                  <TrendingUp className="w-4 h-4 text-violet-500" />
                </div>
                <p className="text-4xl font-bold font-clash tracking-tight">{totalCandidatesFound}</p>
                <p className="text-sm text-muted-foreground mt-1">Candidates discovered</p>
              </div>
            </Card>

            {/* Pipeline */}
            <Card className="group relative overflow-hidden p-6 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 bg-gradient-to-br from-card to-card/80 border-border/50">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-500/10 to-transparent rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-700" />
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center">
                    <Layers className="w-6 h-6 text-amber-500" />
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 text-xs"
                    onClick={() => router.push('/pipeline')}
                  >
                    View
                    <ChevronRight className="w-3 h-3 ml-1" />
                  </Button>
                </div>
                <p className="text-4xl font-bold font-clash tracking-tight">{pipelineCandidates.length}</p>
                <p className="text-sm text-muted-foreground mt-1">In pipeline</p>
              </div>
            </Card>
          </motion.div>

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-5 gap-6">
            {/* Recent Searches - Takes more space */}
            <motion.div variants={itemVariants} className="lg:col-span-3">
              <Card className="h-full">
                <div className="p-6 border-b border-border/50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                      <History className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold font-clash">Recent Searches</h3>
                      <p className="text-sm text-muted-foreground">{searchHistory.length} searches in history</p>
                    </div>
                  </div>
                </div>

                {searchHistory.length > 0 ? (
                  <div className="divide-y divide-border/50">
                    {searchHistory.slice(0, 5).map((item, idx) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + idx * 0.05 }}
                        className="p-5 hover:bg-muted/30 transition-colors cursor-pointer group"
                        onClick={() => router.push(`/search?q=${encodeURIComponent(item.query)}`)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 flex-1 min-w-0">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                              <Search className="w-5 h-5 text-primary" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-medium truncate group-hover:text-primary transition-colors">{item.query}</p>
                              <div className="flex items-center gap-3 mt-1">
                                <span className="text-sm text-muted-foreground flex items-center gap-1">
                                  <Users className="w-3 h-3" />
                                  {item.resultsCount} found
                                </span>
                                <span className="text-sm text-muted-foreground flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {formatTimeAgo(item.timestamp)}
                                </span>
                              </div>
                            </div>
                          </div>
                          <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <ArrowRight className="w-4 h-4" />
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="p-12 text-center">
                    <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-6">
                      <Search className="w-10 h-10 text-muted-foreground" />
                    </div>
                    <h4 className="text-xl font-semibold font-clash mb-2">No searches yet</h4>
                    <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
                      Start your first search to discover exceptional candidates
                    </p>
                    <Button
                      onClick={() => router.push('/search')}
                      className="bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    >
                      <Search className="w-4 h-4 mr-2" />
                      Start Searching
                    </Button>
                  </div>
                )}
              </Card>
            </motion.div>

            {/* Right Sidebar */}
            <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
              {/* Usage Overview Card */}
              <Card className="relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-primary/10 to-transparent rounded-full -mr-20 -mt-20" />
                <div className="relative p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <BarChart3 className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-semibold font-clash">Usage Overview</h3>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between text-sm mb-3">
                        <span className="text-muted-foreground">Monthly credits</span>
                        <span className="font-semibold">{creditsUsedThisMonth} / {monthlyCreditsLimit}</span>
                      </div>
                      <div className="h-3 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${usagePercentage > 80 ? 'bg-gradient-to-r from-orange-500 to-red-500' : 'bg-gradient-to-r from-primary to-accent'}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${usagePercentage}%` }}
                          transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-muted/50 text-center">
                        <p className="text-3xl font-bold font-clash text-primary">{totalSearches}</p>
                        <p className="text-xs text-muted-foreground mt-1">Total Searches</p>
                      </div>
                      <div className="p-4 rounded-xl bg-muted/50 text-center">
                        <p className="text-3xl font-bold font-clash text-primary">{lists.length}</p>
                        <p className="text-xs text-muted-foreground mt-1">Saved Lists</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Quick Actions Card */}
              <Card>
                <div className="p-5 border-b border-border/50">
                  <h3 className="font-semibold font-clash">Quick Actions</h3>
                </div>
                <div className="p-3 space-y-1">
                  {[
                    { icon: Search, label: 'New Search', href: '/search', count: null },
                    { icon: ListChecks, label: 'View Lists', href: '/lists', count: lists.length },
                    { icon: Layers, label: 'View Pipeline', href: '/pipeline', count: pipelineCandidates.length },
                  ].map((action) => (
                    <Button
                      key={action.label}
                      variant="ghost"
                      className="w-full justify-between h-12 px-4 hover:bg-muted/50 group"
                      onClick={() => router.push(action.href)}
                    >
                      <span className="flex items-center gap-3">
                        <action.icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        <span>{action.label}</span>
                      </span>
                      <span className="flex items-center gap-2">
                        {action.count !== null && (
                          <Badge variant="secondary" className="text-xs">{action.count}</Badge>
                        )}
                        <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                      </span>
                    </Button>
                  ))}
                </div>
              </Card>

              {/* Upgrade Prompt - Shows when usage is high */}
              <AnimatePresence>
                {usagePercentage > 70 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <Card className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-card to-accent/10 border-primary/20">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/20 to-transparent rounded-full -mr-10 -mt-10" />
                      <div className="relative p-6">
                        <div className="flex items-center gap-2 mb-3">
                          <Zap className="w-5 h-5 text-primary" />
                          <h3 className="font-semibold font-clash">Running Low on Credits</h3>
                        </div>
                        <p className="text-sm text-muted-foreground mb-4">
                          You&apos;ve used {usagePercentage}% of your monthly credits. Upgrade for unlimited searches.
                        </p>
                        <Button className="w-full bg-primary text-primary-foreground shadow-lg shadow-primary/25">
                          <Zap className="w-4 h-4 mr-2" />
                          Upgrade Plan
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
}
