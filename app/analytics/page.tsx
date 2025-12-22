'use client';

import { motion } from 'framer-motion';
import { useState, useMemo } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Mail,
  Eye,
  MousePointerClick,
  Reply,
  Users,
  Target,
  Calendar,
  Download,
  Filter,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  Inbox,
  Send,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { AppLayout } from '@/components/layout/AppLayout';
import {
  EmailActivityChart,
  PipelineFunnelChart,
  SourceDistributionChart,
  DayOfWeekChart,
  MiniTrendChart,
  generateTimeSeriesData,
  generateDayOfWeekData,
  generateWeeklyTrend,
} from '@/components/analytics/AnalyticsCharts';
import { PIPELINE_STAGE_LABELS, PipelineStage } from '@/lib/types/outreach';
import { useRouter } from 'next/navigation';

// Types for analytics data
interface Campaign {
  id: string;
  name: string;
  analytics: {
    sent: number;
    opened: number;
    clicked: number;
    replied: number;
  };
}

interface EmailTemplate {
  id: string;
  name: string;
  openRate: number;
  responseRate: number;
  usageCount: number;
}

interface EmailSequence {
  id: string;
  name: string;
  steps: unknown[];
  enrolledCount: number;
  completedCount: number;
  openRate: number;
  responseRate: number;
}

export default function AnalyticsPage() {
  const router = useRouter();
  const [timeRange, setTimeRange] = useState('30d');
  const [activeTab, setActiveTab] = useState('overview');

  // Real data will come from stores/API - starting with empty arrays
  const campaigns: Campaign[] = [];
  const templates: EmailTemplate[] = [];
  const sequences: EmailSequence[] = [];

  // Calculate aggregate metrics from real data
  const totalEmails = campaigns.reduce((sum, c) => sum + c.analytics.sent, 0);
  const totalOpened = campaigns.reduce((sum, c) => sum + c.analytics.opened, 0);
  const totalClicked = campaigns.reduce((sum, c) => sum + c.analytics.clicked, 0);
  const totalReplied = campaigns.reduce((sum, c) => sum + c.analytics.replied, 0);

  const avgOpenRate = totalEmails > 0 ? (totalOpened / totalEmails * 100).toFixed(1) : '0.0';
  const avgClickRate = totalEmails > 0 ? (totalClicked / totalEmails * 100).toFixed(1) : '0.0';
  const avgResponseRate = totalEmails > 0 ? (totalReplied / totalEmails * 100).toFixed(1) : '0.0';

  // Check if we have any data
  const hasData = campaigns.length > 0 || templates.length > 0 || sequences.length > 0;

  // Generate chart data only if we have real data
  const timeSeriesData = useMemo(() => {
    if (!hasData) return [];
    const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : timeRange === '90d' ? 90 : 365;
    return generateTimeSeriesData(days);
  }, [timeRange, hasData]);

  const dayOfWeekData = useMemo(() => hasData ? generateDayOfWeekData() : [], [hasData]);
  const weeklyTrend = useMemo(() => hasData ? generateWeeklyTrend() : [], [hasData]);

  // Pipeline data - will be populated from real pipeline data
  const pipelineData = useMemo(() => {
    // Empty pipeline until real data is available
    const stages: { stage: string; count: number; fill: string }[] = [
      { stage: 'Sourced', count: 0, fill: '#3b82f6' },
      { stage: 'Contacted', count: 0, fill: '#8b5cf6' },
      { stage: 'Responded', count: 0, fill: '#22c55e' },
      { stage: 'Screening', count: 0, fill: '#f97316' },
      { stage: 'Interview', count: 0, fill: '#ec4899' },
      { stage: 'Offer', count: 0, fill: '#06b6d4' },
      { stage: 'Hired', count: 0, fill: '#10b981' },
    ];
    return stages;
  }, []);

  // Source distribution data - will be populated from real data
  const sourceData = useMemo(() => [], []);

  const getTrend = (current: number, benchmark: number) => {
    const diff = current - benchmark;
    const isPositive = diff > 0;
    return {
      value: Math.abs(diff).toFixed(1),
      isPositive,
      icon: isPositive ? TrendingUp : TrendingDown,
      color: isPositive ? 'text-green-600' : 'text-red-600',
    };
  };

  // Industry benchmarks
  const benchmarks = {
    openRate: 21.5,
    clickRate: 2.6,
    responseRate: 8.5,
  };

  const openRateTrend = getTrend(parseFloat(avgOpenRate), benchmarks.openRate);
  const clickRateTrend = getTrend(parseFloat(avgClickRate), benchmarks.clickRate);
  const responseTrend = getTrend(parseFloat(avgResponseRate), benchmarks.responseRate);

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">Analytics Dashboard</h1>
            <p className="text-muted-foreground">
              Track your outreach performance and optimize your recruiting
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-32 sm:w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
                <SelectItem value="1y">Last year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" className="hidden sm:flex">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Export</span>
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="hidden sm:block">
                  <MiniTrendChart data={weeklyTrend} color="#3b82f6" />
                </div>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold mb-1">{totalEmails}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Total Emails Sent</p>
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-green-100 dark:bg-green-950 flex items-center justify-center">
                  <Eye className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 dark:text-green-400" />
                </div>
                <div className={`flex items-center gap-1 text-xs ${openRateTrend.color}`}>
                  <openRateTrend.icon className="w-3 h-3" />
                  <span>{openRateTrend.value}%</span>
                </div>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold mb-1">{avgOpenRate}%</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Avg Open Rate</p>
                <p className="text-xs text-muted-foreground mt-1 hidden sm:block">
                  Industry avg: {benchmarks.openRate}%
                </p>
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-purple-100 dark:bg-purple-950 flex items-center justify-center">
                  <MousePointerClick className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div className={`flex items-center gap-1 text-xs ${clickRateTrend.color}`}>
                  <clickRateTrend.icon className="w-3 h-3" />
                  <span>{clickRateTrend.value}%</span>
                </div>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold mb-1">{avgClickRate}%</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Avg Click Rate</p>
                <p className="text-xs text-muted-foreground mt-1 hidden sm:block">
                  Industry avg: {benchmarks.clickRate}%
                </p>
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-orange-100 dark:bg-orange-950 flex items-center justify-center">
                  <Reply className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <div className={`flex items-center gap-1 text-xs ${responseTrend.color}`}>
                  <responseTrend.icon className="w-3 h-3" />
                  <span>{responseTrend.value}%</span>
                </div>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold mb-1">{avgResponseRate}%</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Avg Response Rate</p>
                <p className="text-xs text-muted-foreground mt-1 hidden sm:block">
                  Industry avg: {benchmarks.responseRate}%
                </p>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Tabs for different views */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              <span className="hidden sm:inline">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="outreach" className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span className="hidden sm:inline">Outreach</span>
            </TabsTrigger>
            <TabsTrigger value="pipeline" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">Pipeline</span>
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {!hasData ? (
              <Card className="p-8 sm:p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Activity className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No Analytics Data Yet</h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Start creating campaigns and sending outreach to see your analytics data here.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Button onClick={() => router.push('/outreach/campaigns')} className="w-full sm:w-auto">
                    <Send className="w-4 h-4 mr-2" />
                    Create Campaign
                  </Button>
                  <Button variant="outline" onClick={() => router.push('/search')} className="w-full sm:w-auto">
                    Find Candidates
                  </Button>
                </div>
              </Card>
            ) : (
              <>
                {/* Email Activity Chart */}
                <Card className="p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold">Email Activity Over Time</h3>
                    <Badge variant="secondary" className="text-xs">
                      {timeRange === '7d' ? 'Last 7 days' : timeRange === '30d' ? 'Last 30 days' : timeRange === '90d' ? 'Last 90 days' : 'Last year'}
                    </Badge>
                  </div>
                  <EmailActivityChart data={timeSeriesData} />
                </Card>

                {/* Two Column Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Source Distribution */}
                  <Card className="p-4 sm:p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-semibold">Candidate Sources</h3>
                      <PieChartIcon className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <SourceDistributionChart data={sourceData} />
                  </Card>

                  {/* Best Days to Send */}
                  <Card className="p-4 sm:p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-semibold">Response by Day of Week</h3>
                      <Calendar className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <DayOfWeekChart data={dayOfWeekData} />
                  </Card>
                </div>
              </>
            )}
          </TabsContent>

          {/* Outreach Tab */}
          <TabsContent value="outreach" className="space-y-6">
            {campaigns.length === 0 && templates.length === 0 && sequences.length === 0 ? (
              <Card className="p-8 sm:p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Mail className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No Outreach Data Yet</h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Create campaigns, templates, and sequences to track your outreach performance.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Button onClick={() => router.push('/outreach/campaigns')} className="w-full sm:w-auto">
                    <Send className="w-4 h-4 mr-2" />
                    Create Campaign
                  </Button>
                  <Button variant="outline" onClick={() => router.push('/outreach/templates')} className="w-full sm:w-auto">
                    Create Template
                  </Button>
                </div>
              </Card>
            ) : (
              <>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Campaign Performance */}
                  <Card className="p-4 sm:p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-semibold">Campaign Performance</h3>
                      <Button variant="outline" size="sm" onClick={() => router.push('/outreach/campaigns')}>
                        <BarChart3 className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                    </div>
                    {campaigns.length > 0 ? (
                      <div className="space-y-4">
                        {campaigns.map((campaign) => {
                          const openRate = campaign.analytics.sent > 0
                            ? (campaign.analytics.opened / campaign.analytics.sent * 100).toFixed(1)
                            : '0.0';
                          const responseRate = campaign.analytics.sent > 0
                            ? (campaign.analytics.replied / campaign.analytics.sent * 100).toFixed(1)
                            : '0.0';

                          return (
                            <div key={campaign.id} className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{campaign.name}</span>
                                <span className="text-sm text-muted-foreground">
                                  {campaign.analytics.sent} sent
                                </span>
                              </div>
                              <div className="space-y-1">
                                <div className="flex items-center justify-between text-xs">
                                  <span className="text-muted-foreground">Open Rate</span>
                                  <span className="font-medium">{openRate}%</span>
                                </div>
                                <div className="w-full bg-muted rounded-full h-2">
                                  <div
                                    className="bg-green-500 h-2 rounded-full transition-all"
                                    style={{ width: `${openRate}%` }}
                                  />
                                </div>
                              </div>
                              <div className="space-y-1">
                                <div className="flex items-center justify-between text-xs">
                                  <span className="text-muted-foreground">Response Rate</span>
                                  <span className="font-medium">{responseRate}%</span>
                                </div>
                                <div className="w-full bg-muted rounded-full h-2">
                                  <div
                                    className="bg-orange-500 h-2 rounded-full transition-all"
                                    style={{ width: `${responseRate}%` }}
                                  />
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-center py-6 text-muted-foreground">
                        <p className="text-sm">No campaigns yet</p>
                      </div>
                    )}
                  </Card>

                  {/* Template Performance */}
                  <Card className="p-4 sm:p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-semibold">Top Performing Templates</h3>
                      <Button variant="outline" size="sm" onClick={() => router.push('/outreach/templates')}>
                        View All
                      </Button>
                    </div>
                    {templates.length > 0 ? (
                      <div className="space-y-4">
                        {templates.sort((a, b) => b.responseRate - a.responseRate).map((template) => (
                          <div key={template.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                            <div className="flex-1">
                              <p className="font-medium text-sm mb-1">{template.name}</p>
                              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Eye className="w-3 h-3" />
                                  {template.openRate}%
                                </span>
                                <span className="flex items-center gap-1">
                                  <Reply className="w-3 h-3" />
                                  {template.responseRate}%
                                </span>
                                <span>{template.usageCount} uses</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <Badge variant={template.responseRate >= 25 ? 'default' : 'secondary'}>
                                {template.responseRate >= 25 ? 'Excellent' : 'Good'}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-6 text-muted-foreground">
                        <p className="text-sm">No templates yet</p>
                      </div>
                    )}
                  </Card>
                </div>

                {/* Sequence Performance */}
                <Card className="p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold">Sequence Performance</h3>
                    <Button variant="outline" size="sm" onClick={() => router.push('/outreach/sequences')}>
                      View All Sequences
                    </Button>
                  </div>
                  {sequences.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {sequences.map((sequence) => (
                        <div key={sequence.id} className="space-y-4 p-4 bg-muted/30 rounded-lg">
                          <div>
                            <p className="font-medium mb-1">{sequence.name}</p>
                            <p className="text-sm text-muted-foreground">{sequence.steps.length} steps</p>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-2xl font-bold">{sequence.enrolledCount}</p>
                              <p className="text-xs text-muted-foreground">Enrolled</p>
                            </div>
                            <div>
                              <p className="text-2xl font-bold">{sequence.completedCount}</p>
                              <p className="text-xs text-muted-foreground">Completed</p>
                            </div>
                            <div>
                              <p className="text-2xl font-bold">{sequence.openRate}%</p>
                              <p className="text-xs text-muted-foreground">Open Rate</p>
                            </div>
                            <div>
                              <p className="text-2xl font-bold">{sequence.responseRate}%</p>
                              <p className="text-xs text-muted-foreground">Response</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-6 text-muted-foreground">
                      <p className="text-sm">No sequences yet</p>
                    </div>
                  )}
                </Card>
              </>
            )}
          </TabsContent>

          {/* Pipeline Tab */}
          <TabsContent value="pipeline" className="space-y-6">
            {pipelineData.every(item => item.count === 0) ? (
              <Card className="p-8 sm:p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No Pipeline Data Yet</h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Add candidates to your pipeline to see conversion funnel analytics here.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Button onClick={() => router.push('/pipeline')} className="w-full sm:w-auto">
                    <Target className="w-4 h-4 mr-2" />
                    View Pipeline
                  </Button>
                  <Button variant="outline" onClick={() => router.push('/search')} className="w-full sm:w-auto">
                    Find Candidates
                  </Button>
                </div>
              </Card>
            ) : (
              <>
                {/* Pipeline Funnel */}
                <Card className="p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold">Pipeline Conversion Funnel</h3>
                    <Badge variant="secondary">Live Data</Badge>
                  </div>
                  <PipelineFunnelChart data={pipelineData} />
                </Card>

                {/* Pipeline Stage Breakdown */}
                <Card className="p-4 sm:p-6">
                  <h3 className="text-lg font-semibold mb-6">Stage Breakdown</h3>
                  <div className="space-y-3">
                    {pipelineData.map((item) => {
                      const rate = pipelineData[0].count > 0
                        ? ((item.count / pipelineData[0].count) * 100).toFixed(1)
                        : '0.0';
                      return (
                        <div key={item.stage} className="relative">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">{item.stage}</span>
                            <div className="flex items-center gap-4">
                              <span className="text-sm text-muted-foreground">{item.count} candidates</span>
                              <span className="text-sm font-semibold">{rate}%</span>
                            </div>
                          </div>
                          <div className="w-full bg-muted rounded-full h-8 overflow-hidden">
                            <div
                              className="h-8 rounded-full flex items-center justify-end px-3 text-white text-sm font-medium transition-all"
                              style={{
                                width: `${rate}%`,
                                backgroundColor: item.fill,
                                minWidth: item.count > 0 ? '60px' : '0',
                              }}
                            >
                              {parseFloat(rate) > 10 ? `${rate}%` : ''}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Card>

                {/* Conversion Metrics - calculated from real data */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { from: 'Sourced', to: 'Contacted', color: 'text-blue-600' },
                    { from: 'Contacted', to: 'Responded', color: 'text-purple-600' },
                    { from: 'Responded', to: 'Interview', color: 'text-orange-600' },
                    { from: 'Offer', to: 'Hired', color: 'text-green-600' },
                  ].map(({ from, to, color }) => {
                    const fromStage = pipelineData.find(p => p.stage === from);
                    const toStage = pipelineData.find(p => p.stage === to);
                    const rate = fromStage && fromStage.count > 0 && toStage
                      ? ((toStage.count / fromStage.count) * 100).toFixed(1)
                      : '0.0';
                    return (
                      <Card key={`${from}-${to}`} className="p-4">
                        <div className="text-center">
                          <p className={`text-3xl font-bold ${color}`}>{rate}%</p>
                          <p className="text-xs text-muted-foreground mt-1">{from} → {to}</p>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
