'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter, useParams } from 'next/navigation';
import {
  ArrowLeft,
  Users,
  Filter,
  Download,
  Mail,
  MoreVertical,
  UserMinus,
  MapPin,
  Briefcase,
  Star,
  Edit,
  Trash2,
  Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { mockCandidates } from '@/lib/data/mockData';
import { Candidate } from '@/lib/types/candidate';
import { PipelineStage, PIPELINE_STAGE_LABELS, PIPELINE_STAGE_COLORS } from '@/lib/types/outreach';

export default function ListDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [searchQuery, setSearchQuery] = useState('');

  // In real app, fetch list details by ID
  const listId = params.id as string;
  const listName = 'Senior Engineers - SF Bay Area';
  const listDescription = 'Experienced senior engineers in the SF Bay Area for our backend positions';

  // For demo, show random subset of candidates
  const [candidates] = useState<Candidate[]>(mockCandidates.slice(0, 8));

  const filteredCandidates = candidates.filter(candidate =>
    candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    candidate.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    candidate.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  const getStageColor = (stage: PipelineStage) => {
    const color = PIPELINE_STAGE_COLORS[stage];
    return `bg-${color}-100 text-${color}-700 dark:bg-${color}-900 dark:text-${color}-300`;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.back()}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Lists
        </Button>

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold">{listName}</h1>
              <Button variant="ghost" size="icon">
                <Edit className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-muted-foreground mb-4">{listDescription}</p>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium">{candidates.length}</span>
                <span className="text-muted-foreground">candidates</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-500" />
                <span className="text-muted-foreground">Created Jan 15, 2025</span>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Mail className="w-4 h-4 mr-2" />
              Send Email
            </Button>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Candidates
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total', value: candidates.length, color: 'blue' },
            { label: 'Contacted', value: candidates.filter(c => c.pipelineStage === PipelineStage.CONTACTED || c.pipelineStage === PipelineStage.RESPONDED).length, color: 'purple' },
            { label: 'Interviewing', value: candidates.filter(c => c.pipelineStage === PipelineStage.INTERVIEWING).length, color: 'green' },
            { label: 'Avg Match', value: `${Math.round(candidates.reduce((sum, c) => sum + c.matchScore, 0) / candidates.length)}%`, color: 'orange' },
          ].map((stat, index) => (
            <Card key={index} className="p-6">
              <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
              <p className="text-3xl font-bold">{stat.value}</p>
            </Card>
          ))}
        </div>

        {/* Search */}
        <Card className="p-4 mb-6">
          <div className="flex gap-4">
            <Input
              placeholder="Search candidates in this list..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </Card>

        {/* Candidates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCandidates.map((candidate, index) => (
            <motion.div
              key={candidate.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="p-6 hover:shadow-lg transition-all cursor-pointer group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3 flex-1">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={candidate.avatar} />
                      <AvatarFallback>{getInitials(candidate.name)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate">{candidate.name}</h3>
                      <p className="text-sm text-muted-foreground truncate">
                        {candidate.title}
                      </p>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => router.push(`/candidates/${candidate.id}`)}>
                        View Profile
                      </DropdownMenuItem>
                      <DropdownMenuItem>Send Email</DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600">
                        <UserMinus className="w-4 h-4 mr-2" />
                        Remove from List
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Briefcase className="w-4 h-4" />
                    <span className="truncate">{candidate.company}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{candidate.location}</span>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {candidate.skills.slice(0, 3).map((skill, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {skill.name}
                      </Badge>
                    ))}
                    {candidate.skills.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{candidate.skills.length - 3}
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t">
                    <Badge variant="secondary" className={getStageColor(candidate.pipelineStage || PipelineStage.SOURCED)}>
                      {PIPELINE_STAGE_LABELS[candidate.pipelineStage || PipelineStage.SOURCED]}
                    </Badge>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary"
                          style={{ width: `${candidate.matchScore}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{candidate.matchScore}%</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    onClick={() => router.push(`/candidates/${candidate.id}`)}
                  >
                    View Profile
                  </Button>
                  <Button size="sm" className="flex-1">
                    <Mail className="w-4 h-4 mr-2" />
                    Contact
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredCandidates.length === 0 && (
          <Card className="p-12 text-center">
            <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-lg font-medium mb-2">No candidates found</p>
            <p className="text-sm text-muted-foreground">
              Try adjusting your search
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
