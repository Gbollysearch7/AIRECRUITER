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

  // Example search suggestions for new users
  const searchSuggestions = [
    'Senior React developers in San Francisco',
    'AI/ML engineers with startup experience',
    'Product designers with B2B SaaS background',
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

  // Candidates will be populated from search results and lists
  const recentCandidates: Array<{
    id: string;
    name: string;
    title: string;
    company: string;
    matchScore: number;
    status: string;
    semanticMatch: boolean;
  }> = [];

  // Agents will be populated when user creates them
  const activeAgents: Array<{ name: string; found: number; status: string }> = [];

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-4 sm:space-y-6 lg:space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">
            Welcome back, <span className="text-primary">Recruiter</span>
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Find top passive candidates your competitors can't reach
          </p>
        </motion.div>

        {/* Key Outcomes Stats - From Pitch Deck */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {keyOutcomes.map((stat) => (
            <Card key={stat.label} className="p-4 sm:p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-2 sm:mb-3">
                <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg ${stat.bgColor} flex items-center justify-center ${stat.textColor}`}>
                  <stat.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
              </div>
              <p className="text-lg sm:text-2xl font-bold mb-0.5">{stat.label}</p>
              <p className="text-xs sm:text-sm font-medium text-foreground">{stat.sublabel}</p>
              <p className="text-[10px] sm:text-xs text-muted-foreground mt-1 hidden sm:block">{stat.description}</p>
            </Card>
          ))}
        </motion.div>

        {/* Prominent Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-4 sm:p-6 lg:p-8 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4 sm:mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Brain className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold">Semantic AI Search</h2>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Describe the role naturally
                  </p>
                </div>
              </div>
              <Badge variant="secondary" className="self-start sm:ml-auto bg-primary/10 text-primary text-xs">
                <Sparkles className="w-3 h-3 mr-1" />
                LLM Powered
              </Badge>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Try: Senior React engineers in SF..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  className="pl-10 sm:pl-12 h-12 sm:h-14 text-sm sm:text-base border-2 focus-visible:ring-primary"
                />
              </div>
              <Button
                size="lg"
                onClick={handleSearch}
                className="h-12 sm:h-14 px-6 sm:px-8 bg-primary text-white hover:bg-primary/90"
              >
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Search
              </Button>
            </div>

            {/* Search Suggestions */}
            <div className="mt-4 sm:mt-6 space-y-2">
              <p className="text-xs sm:text-sm font-medium text-muted-foreground">Try these searches:</p>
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
                    className="text-[10px] sm:text-xs h-7 sm:h-8"
                  >
                    <Sparkles className="w-3 h-3 mr-1 hidden sm:inline text-primary" />
                    <span className="truncate max-w-[150px] sm:max-w-none">{search}</span>
                  </Button>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Recent Candidates */}
          <div className="lg:col-span-2 order-2 lg:order-1">
            <Card>
              <div className="p-4 sm:p-6 border-b border-border flex items-center justify-between">
                <div>
                  <h3 className="text-base sm:text-lg font-semibold">Top Matches</h3>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">AI-ranked by relevance</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => router.push('/candidates')}
                  className="text-xs sm:text-sm"
                >
                  View All
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-2" />
                </Button>
              </div>
              {recentCandidates.length > 0 ? (
                <div className="divide-y divide-border">
                  {recentCandidates.map((candidate, idx) => (
                    <motion.div
                      key={candidate.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + idx * 0.1 }}
                      className="p-4 sm:p-6 hover:bg-accent/5 transition-colors cursor-pointer"
                      onClick={() => router.push(`/candidates/${candidate.id}`)}
                    >
                      <div className="flex items-start gap-3 sm:gap-4">
                        <Avatar className="w-10 h-10 sm:w-12 sm:h-12 shrink-0">
                          <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm sm:text-base">
                            {candidate.name
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 sm:gap-4 mb-1">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-1 sm:gap-2">
                                <h4 className="font-semibold text-sm sm:text-base truncate">{candidate.name}</h4>
                                {candidate.semanticMatch && (
                                  <Badge variant="secondary" className="text-[10px] sm:text-xs bg-primary/10 text-primary hidden sm:flex">
                                    <Brain className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-0.5 sm:mr-1" />
                                    Semantic
                                  </Badge>
                                )}
                              </div>
                              <p className="text-xs sm:text-sm text-muted-foreground truncate">
                                {candidate.title} at {candidate.company}
                              </p>
                            </div>
                            <div className="text-right shrink-0">
                              <div className="text-lg sm:text-2xl font-bold text-primary">
                                {candidate.matchScore}%
                              </div>
                              <p className="text-[10px] sm:text-xs text-muted-foreground">match</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 mt-2 sm:mt-3">
                            <Badge variant="secondary" className="text-[10px] sm:text-xs">
                              {candidate.status}
                            </Badge>
                            <Button size="sm" variant="outline" className="text-xs h-7 sm:h-8 hidden sm:flex">
                              View Profile
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">No candidates yet</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Search for candidates to see your top matches here
                  </p>
                  <Button onClick={() => router.push('/search')} className="bg-primary text-white">
                    <Search className="w-4 h-4 mr-2" />
                    Start Searching
                  </Button>
                </div>
              )}
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4 sm:space-y-6 order-1 lg:order-2">
            {/* Value Proposition Card - Hidden on mobile to save space */}
            <Card className="p-4 sm:p-6 bg-gradient-to-br from-primary/10 to-transparent border-primary/20 hidden sm:block">
              <div className="flex items-center gap-2 mb-3">
                <Target className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                <h3 className="font-semibold text-sm sm:text-base">Why Talist.ai?</h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li className="flex items-start gap-2">
                  <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Reach passive candidates</span>
                </li>
                <li className="flex items-start gap-2">
                  <Brain className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Semantic AI understands context</span>
                </li>
                <li className="flex items-start gap-2">
                  <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Results in minutes</span>
                </li>
              </ul>
            </Card>

            {/* Quick Actions - Show first on mobile */}
            <Card className="lg:hidden">
              <div className="p-3 sm:p-4 border-b border-border">
                <h3 className="font-semibold text-sm sm:text-base">Quick Actions</h3>
              </div>
              <div className="p-3 sm:p-4 grid grid-cols-3 gap-2">
                <Button
                  variant="outline"
                  className="flex-col h-auto py-3 text-xs"
                  onClick={() => router.push('/search')}
                >
                  <Search className="w-4 h-4 mb-1" />
                  Search
                </Button>
                <Button
                  variant="outline"
                  className="flex-col h-auto py-3 text-xs"
                  onClick={() => router.push('/agents')}
                >
                  <Bot className="w-4 h-4 mb-1" />
                  Agents
                </Button>
                <Button
                  variant="outline"
                  className="flex-col h-auto py-3 text-xs"
                  onClick={() => router.push('/candidates')}
                >
                  <Users className="w-4 h-4 mb-1" />
                  Candidates
                </Button>
              </div>
            </Card>

            {/* Active AI Agents */}
            <Card>
              <div className="p-3 sm:p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-semibold text-sm sm:text-base">Active AI Agents</h3>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => router.push('/agents')}
                  className="h-7 w-7 sm:h-8 sm:w-8 p-0"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              {activeAgents.length > 0 ? (
                <div className="p-3 sm:p-4 space-y-2 sm:space-y-3">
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
                        <span className="text-xs sm:text-sm font-medium">{agent.name}</span>
                      </div>
                      <span className="text-[10px] sm:text-xs text-muted-foreground">
                        {agent.found} found
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center">
                  <p className="text-sm text-muted-foreground mb-3">
                    No active agents yet
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => router.push('/agents')}
                    className="text-xs"
                  >
                    <Plus className="w-3 h-3 mr-1" />
                    Create Agent
                  </Button>
                </div>
              )}
              <div className="p-3 sm:p-4 border-t border-border">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full text-xs sm:text-sm"
                  onClick={() => router.push('/agents')}
                >
                  View All Agents
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-2" />
                </Button>
              </div>
            </Card>

            {/* Quick Actions - Desktop only */}
            <Card className="hidden lg:block">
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
