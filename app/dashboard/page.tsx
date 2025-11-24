'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Sparkles,
  Users,
  TrendingUp,
  Bot,
  Target,
  Clock,
  Star,
  ArrowRight,
  Zap,
  Plus,
  BookmarkPlus,
  Timer,
  DollarSign,
  UserCheck,
  Eye,
  Brain,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { AppLayout } from '@/components/layout/AppLayout';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const recentSearches = [
    'Senior React developers in San Francisco',
    'AI/ML engineers from FAANG companies',
    'Product designers with B2B SaaS experience',
  ];

  // Key outcome stats from pitch deck
  const keyOutcomes = [
    {
      label: '+95% Faster',
      sublabel: 'Shortlisting',
      description: 'Near-instant results',
      icon: Timer,
      bgColor: 'bg-green-100 dark:bg-green-950',
      textColor: 'text-green-600'
    },
    {
      label: '+85% More',
      sublabel: 'Qualified',
      description: 'High-fit candidates',
      icon: UserCheck,
      bgColor: 'bg-blue-100 dark:bg-blue-950',
      textColor: 'text-blue-600'
    },
    {
      label: '-80% Cost',
      sublabel: 'Per Hire',
      description: 'Reduce agency fees',
      icon: DollarSign,
      bgColor: 'bg-purple-100 dark:bg-purple-950',
      textColor: 'text-purple-600'
    },
    {
      label: '10x Faster',
      sublabel: 'Productivity',
      description: 'Automate sourcing',
      icon: Zap,
      bgColor: 'bg-orange-100 dark:bg-orange-950',
      textColor: 'text-orange-600'
    },
  ];

  const recentCandidates = [
    {
      id: '1',
      name: 'Sarah Johnson',
      title: 'Senior React Developer',
      company: 'TechCorp',
      matchScore: 95,
      status: 'new',
      semanticMatch: true,
    },
    {
      id: '2',
      name: 'Michael Chen',
      title: 'Full Stack Engineer',
      company: 'StartupXYZ',
      matchScore: 88,
      status: 'contacted',
      semanticMatch: true,
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      title: 'Frontend Developer',
      company: 'DesignHub',
      matchScore: 82,
      status: 'interviewing',
      semanticMatch: false,
    },
  ];

  const activeAgents = [
    { name: 'React Developers', found: 47, status: 'active' },
    { name: 'AI/ML Engineers', found: 32, status: 'active' },
    { name: 'Product Designers', found: 28, status: 'paused' },
  ];

  return (
    <AppLayout>
      <div className="p-8 max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, <span className="text-primary">Recruiter</span>
          </h1>
          <p className="text-muted-foreground">
            Find top passive candidates your competitors can't reach
          </p>
        </motion.div>

        {/* Key Outcomes Stats - From Pitch Deck */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {keyOutcomes.map((stat) => (
            <Card key={stat.label} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg ${stat.bgColor} flex items-center justify-center ${stat.textColor}`}>
                  <stat.icon className="w-5 h-5" />
                </div>
              </div>
              <p className="text-2xl font-bold mb-0.5">{stat.label}</p>
              <p className="text-sm font-medium text-foreground">{stat.sublabel}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            </Card>
          ))}
        </motion.div>

        {/* Prominent Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-8 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Semantic AI Search</h2>
                <p className="text-sm text-muted-foreground">
                  Describe the role like you're chatting — no keywords needed
                </p>
              </div>
              <Badge variant="secondary" className="ml-auto bg-primary/10 text-primary">
                <Sparkles className="w-3 h-3 mr-1" />
                Powered by LLM
              </Badge>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Try: Senior engineers with React and Node.js experience, based in SF Bay Area..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  className="pl-12 h-14 text-base border-2 focus-visible:ring-primary"
                />
              </div>
              <Button
                size="lg"
                onClick={handleSearch}
                className="h-14 px-8 bg-primary text-white hover:bg-primary/90"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Search
              </Button>
            </div>

            {/* Recent Searches */}
            <div className="mt-6 space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Recent searches:</p>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((search, idx) => (
                  <Button
                    key={idx}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSearchQuery(search);
                      router.push(`/search?q=${encodeURIComponent(search)}`);
                    }}
                    className="text-xs"
                  >
                    <Clock className="w-3 h-3 mr-1" />
                    {search}
                  </Button>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Candidates */}
          <div className="lg:col-span-2">
            <Card>
              <div className="p-6 border-b border-border flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Top Matches</h3>
                  <p className="text-xs text-muted-foreground">AI-ranked by relevance and fit</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => router.push('/candidates')}
                >
                  View All
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
              <div className="divide-y divide-border">
                {recentCandidates.map((candidate, idx) => (
                  <motion.div
                    key={candidate.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                    className="p-6 hover:bg-accent/5 transition-colors cursor-pointer"
                    onClick={() => router.push(`/candidates/${candidate.id}`)}
                  >
                    <div className="flex items-start gap-4">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                          {candidate.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-1">
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-semibold">{candidate.name}</h4>
                              {candidate.semanticMatch && (
                                <Badge variant="secondary" className="text-xs bg-primary/10 text-primary">
                                  <Brain className="w-3 h-3 mr-1" />
                                  Semantic Match
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {candidate.title} at {candidate.company}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary">
                              {candidate.matchScore}%
                            </div>
                            <p className="text-xs text-muted-foreground">match</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mt-3">
                          <Badge variant="secondary" className="text-xs">
                            {candidate.status}
                          </Badge>
                          <Button size="sm" variant="outline">
                            View Profile
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Value Proposition Card */}
            <Card className="p-6 bg-gradient-to-br from-primary/10 to-transparent border-primary/20">
              <div className="flex items-center gap-2 mb-3">
                <Target className="w-5 h-5 text-primary" />
                <h3 className="font-semibold">Why Talist.ai?</h3>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <Eye className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Reach passive candidates your competitors can't</span>
                </li>
                <li className="flex items-start gap-2">
                  <Brain className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Semantic AI understands context, not just keywords</span>
                </li>
                <li className="flex items-start gap-2">
                  <Zap className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>See results in minutes, not weeks</span>
                </li>
              </ul>
            </Card>

            {/* Active AI Agents */}
            <Card>
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-semibold">Active AI Agents</h3>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => router.push('/agents')}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <div className="p-4 space-y-3">
                {activeAgents.map((agent, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between hover:bg-accent/5 p-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          agent.status === 'active'
                            ? 'bg-green-500 animate-pulse'
                            : 'bg-yellow-500'
                        }`}
                      />
                      <span className="text-sm font-medium">{agent.name}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {agent.found} found
                    </span>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-border">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => router.push('/agents')}
                >
                  View All Agents
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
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
                  onClick={() => router.push('/agents')}
                >
                  <Bot className="w-4 h-4 mr-2" />
                  Create AI Agent
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <BookmarkPlus className="w-4 h-4 mr-2" />
                  Saved Searches
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
