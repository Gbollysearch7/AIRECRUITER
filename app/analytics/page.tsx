'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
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
import { AppLayout } from '@/components/layout/AppLayout';
import { mockCampaigns, mockEmailTemplates, mockEmailSequences } from '@/lib/data/mockData';

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('30d');

  // Calculate aggregate metrics
  const campaigns = mockCampaigns;
  const templates = mockEmailTemplates;
  const sequences = mockEmailSequences;

  const totalEmails = campaigns.reduce((sum, c) => sum + c.analytics.sent, 0);
  const totalOpened = campaigns.reduce((sum, c) => sum + c.analytics.opened, 0);
  const totalClicked = campaigns.reduce((sum, c) => sum + c.analytics.clicked, 0);
  const totalReplied = campaigns.reduce((sum, c) => sum + c.analytics.replied, 0);

  const avgOpenRate = totalEmails > 0 ? (totalOpened / totalEmails * 100).toFixed(1) : '0.0';
  const avgClickRate = totalEmails > 0 ? (totalClicked / totalEmails * 100).toFixed(1) : '0.0';
  const avgResponseRate = totalEmails > 0 ? (totalReplied / totalEmails * 100).toFixed(1) : '0.0';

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
      <div className="p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Analytics Dashboard</h1>
            <p className="text-muted-foreground">
              Track your outreach performance and optimize your recruiting
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
                <SelectItem value="1y">Last year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <Badge variant="secondary" className="text-xs">
                  All Time
                </Badge>
              </div>
              <div>
                <p className="text-3xl font-bold mb-1">{totalEmails}</p>
                <p className="text-sm text-muted-foreground">Total Emails Sent</p>
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-950 flex items-center justify-center">
                  <Eye className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <div className={`flex items-center gap-1 text-xs ${openRateTrend.color}`}>
                  <openRateTrend.icon className="w-3 h-3" />
                  <span>{openRateTrend.value}%</span>
                </div>
              </div>
              <div>
                <p className="text-3xl font-bold mb-1">{avgOpenRate}%</p>
                <p className="text-sm text-muted-foreground">Avg Open Rate</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Industry avg: {benchmarks.openRate}%
                </p>
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-purple-100 dark:bg-purple-950 flex items-center justify-center">
                  <MousePointerClick className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div className={`flex items-center gap-1 text-xs ${clickRateTrend.color}`}>
                  <clickRateTrend.icon className="w-3 h-3" />
                  <span>{clickRateTrend.value}%</span>
                </div>
              </div>
              <div>
                <p className="text-3xl font-bold mb-1">{avgClickRate}%</p>
                <p className="text-sm text-muted-foreground">Avg Click Rate</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Industry avg: {benchmarks.clickRate}%
                </p>
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-orange-100 dark:bg-orange-950 flex items-center justify-center">
                  <Reply className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <div className={`flex items-center gap-1 text-xs ${responseTrend.color}`}>
                  <responseTrend.icon className="w-3 h-3" />
                  <span>{responseTrend.value}%</span>
                </div>
              </div>
              <div>
                <p className="text-3xl font-bold mb-1">{avgResponseRate}%</p>
                <p className="text-sm text-muted-foreground">Avg Response Rate</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Industry avg: {benchmarks.responseRate}%
                </p>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Campaign Performance */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Campaign Performance</h3>
              <Button variant="outline" size="sm">
                <BarChart3 className="w-4 h-4 mr-2" />
                View Details
              </Button>
            </div>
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
                          className="bg-green-500 h-2 rounded-full"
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
                          className="bg-orange-500 h-2 rounded-full"
                          style={{ width: `${responseRate}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Template Performance */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Top Performing Templates</h3>
              <Button variant="outline" size="sm">
                View All
              </Button>
            </div>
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
          </Card>
        </div>

        {/* Sequence Performance */}
        <Card className="p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Sequence Performance</h3>
            <Button variant="outline" size="sm">
              View All Sequences
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sequences.map((sequence) => (
              <div key={sequence.id} className="space-y-4">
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
        </Card>

        {/* Pipeline Conversion Funnel */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-6">Pipeline Conversion Funnel</h3>
          <div className="space-y-3">
            {[
              { stage: 'Sourced', count: 150, rate: 100 },
              { stage: 'Contacted', count: 120, rate: 80 },
              { stage: 'Responded', count: 45, rate: 30 },
              { stage: 'Screening', count: 32, rate: 21 },
              { stage: 'Interviewing', count: 18, rate: 12 },
              { stage: 'Offer', count: 8, rate: 5 },
              { stage: 'Hired', count: 5, rate: 3 },
            ].map((item, idx) => (
              <div key={item.stage} className="relative">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{item.stage}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground">{item.count} candidates</span>
                    <span className="text-sm font-semibold">{item.rate}%</span>
                  </div>
                </div>
                <div className="w-full bg-muted rounded-full h-8 overflow-hidden">
                  <div
                    className="h-8 rounded-full flex items-center justify-end px-3 text-white text-sm font-medium"
                    style={{
                      width: `${item.rate}%`,
                      background: `hsl(${220 - idx * 20}, 70%, 50%)`,
                    }}
                  >
                    {item.rate}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
