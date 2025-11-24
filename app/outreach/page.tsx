'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
  Send,
  Mail,
  FileText,
  Workflow,
  ArrowRight,
  TrendingUp,
  Users,
  Eye,
  MessageSquare,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { AppLayout } from '@/components/layout/AppLayout';
import { mockCampaigns } from '@/lib/data/mockData';

export default function OutreachPage() {
  const router = useRouter();

  // Calculate stats from campaigns
  const totalSent = mockCampaigns.reduce((sum, c) => sum + c.analytics.sent, 0);
  const totalOpened = mockCampaigns.reduce((sum, c) => sum + c.analytics.opened, 0);
  const totalReplied = mockCampaigns.reduce((sum, c) => sum + c.analytics.replied, 0);
  const openRate = totalSent > 0 ? Math.round((totalOpened / totalSent) * 100) : 0;
  const replyRate = totalSent > 0 ? Math.round((totalReplied / totalSent) * 100) : 0;

  const outreachSections = [
    {
      title: 'Campaigns',
      description: 'Manage and track your outreach campaigns',
      icon: <Send className="w-6 h-6" />,
      href: '/outreach/campaigns',
      stats: `${mockCampaigns.length} active`,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-950',
    },
    {
      title: 'Templates',
      description: 'Create and manage email templates',
      icon: <FileText className="w-6 h-6" />,
      href: '/outreach/templates',
      stats: '12 templates',
      color: 'text-purple-500',
      bgColor: 'bg-purple-50 dark:bg-purple-950',
    },
    {
      title: 'Sequences',
      description: 'Build automated outreach sequences',
      icon: <Workflow className="w-6 h-6" />,
      href: '/outreach/sequences',
      stats: '5 sequences',
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-950',
    },
  ];

  const quickStats = [
    {
      label: 'Emails Sent',
      value: totalSent,
      icon: <Mail className="w-5 h-5" />,
      color: 'text-blue-500',
    },
    {
      label: 'Open Rate',
      value: `${openRate}%`,
      icon: <Eye className="w-5 h-5" />,
      color: 'text-green-500',
    },
    {
      label: 'Reply Rate',
      value: `${replyRate}%`,
      icon: <MessageSquare className="w-5 h-5" />,
      color: 'text-purple-500',
    },
    {
      label: 'Active Campaigns',
      value: mockCampaigns.filter(c => c.status === 'active').length,
      icon: <TrendingUp className="w-5 h-5" />,
      color: 'text-orange-500',
    },
  ];

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Outreach</h1>
            <p className="text-muted-foreground">
              Manage campaigns, templates, and sequences for candidate outreach
            </p>
          </div>
          <Button onClick={() => router.push('/outreach/campaigns')}>
            <Send className="w-4 h-4 mr-2" />
            New Campaign
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {quickStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  </div>
                  <div className={`${stat.color}`}>{stat.icon}</div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Outreach Sections */}
        <h2 className="text-xl font-semibold mb-4">Outreach Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {outreachSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.4 }}
            >
              <Card
                className="p-6 hover:shadow-lg transition-all cursor-pointer group"
                onClick={() => router.push(section.href)}
              >
                <div className={`w-12 h-12 rounded-lg ${section.bgColor} flex items-center justify-center mb-4`}>
                  <span className={section.color}>{section.icon}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 flex items-center justify-between">
                  {section.title}
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {section.description}
                </p>
                <p className="text-sm font-medium text-primary">{section.stats}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Recent Campaigns */}
        <h2 className="text-xl font-semibold mb-4">Recent Campaigns</h2>
        <div className="space-y-4">
          {mockCampaigns.slice(0, 3).map((campaign, index) => (
            <motion.div
              key={campaign.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 + 0.7 }}
            >
              <Card
                className="p-4 hover:shadow-md transition-all cursor-pointer"
                onClick={() => router.push('/outreach/campaigns')}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Send className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">{campaign.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {campaign.analytics.sent} sent · {campaign.analytics.opened} opened · {campaign.analytics.replied} replied
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm font-medium">
                        {Math.round((campaign.analytics.opened / campaign.analytics.sent) * 100)}% open rate
                      </p>
                      <p className="text-xs text-muted-foreground capitalize">{campaign.status}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <Button variant="outline" onClick={() => router.push('/outreach/campaigns')}>
            View All Campaigns
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
