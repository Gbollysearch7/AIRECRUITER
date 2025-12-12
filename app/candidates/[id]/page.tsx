'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  MapPin,
  Briefcase,
  Mail,
  Phone,
  ExternalLink,
  Github,
  Linkedin,
  Calendar,
  Award,
  GraduationCap,
  Star,
  Download,
  Bookmark,
  Share2,
  AlertCircle,
  PanelRightOpen,
  MessageCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { useSearchStore } from '@/lib/stores/useSearchStore';
import { SplitViewProvider, useSplitView } from '@/lib/contexts/SplitViewContext';
import { SplitViewPanel } from '@/components/layout/SplitViewPanel';
import { Candidate } from '@/lib/types/candidate';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { CommentSection } from '@/components/comments/CommentSection';

function CandidateProfileContent() {
  const params = useParams();
  const router = useRouter();
  const candidateId = params.id as string;

  // Get candidate from store
  const { selectedCandidate, candidates } = useSearchStore();
  const { openSplitView, splitView, closeSplitView, isOpen } = useSplitView();
  const [candidate, setCandidate] = useState<Candidate | null>(null);

  useEffect(() => {
    // First try to use selectedCandidate from store
    if (selectedCandidate && selectedCandidate.id === candidateId) {
      setCandidate(selectedCandidate);
    } else {
      // Otherwise, try to find in candidates array
      const found = candidates.find(c => c.id === candidateId);
      if (found) {
        setCandidate(found);
      }
    }
  }, [candidateId, selectedCandidate, candidates]);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Loading or not found state
  if (!candidate) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
        {/* Header */}
        <div className="border-b border-border/40 bg-background/60 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Button
              variant="ghost"
              onClick={() => router.back()}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Results
            </Button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Card className="p-12 text-center glass-morphism">
            <div className="w-16 h-16 rounded-full bg-yellow-500/10 flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-yellow-500" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Candidate Not Found</h3>
            <p className="text-muted-foreground mb-6">
              This candidate may have been loaded from a previous search session.
              Please search again to view candidate details.
            </p>
            <Button onClick={() => router.push('/search')} className="bg-primary text-white hover:bg-primary/90">
              Go to Search
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      {/* Main Content - shrinks when split view is open */}
      <motion.div
        animate={{ width: isOpen ? '50%' : '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className={cn(isOpen ? 'w-1/2' : 'w-full')}
      >
      {/* Header */}
      <div className="border-b border-border/40 bg-background/60 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => router.back()}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Results
            </Button>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Bookmark className="w-4 h-4 mr-2" />
                Save
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Profile Card */}
              <Card className="p-6 glass-morphism text-center">
                <Avatar className="w-32 h-32 mx-auto mb-4 border-4 border-primary/20">
                  <AvatarImage src={candidate.avatar} alt={candidate.name} />
                  <AvatarFallback className="text-3xl font-semibold gradient-bg text-white">
                    {getInitials(candidate.name)}
                  </AvatarFallback>
                </Avatar>

                <h1 className="text-2xl font-bold mb-1">{candidate.name}</h1>
                <p className="text-lg text-muted-foreground mb-4">
                  {candidate.title}
                </p>

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full gradient-bg text-white font-semibold mb-6">
                  <Star className="w-4 h-4" />
                  {candidate.matchScore}% Match
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Briefcase className="w-4 h-4" />
                    {candidate.company}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {candidate.location}
                  </div>
                  {candidate.email && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Mail className="w-4 h-4" />
                      {candidate.email}
                    </div>
                  )}
                  {candidate.phone && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="w-4 h-4" />
                      {candidate.phone}
                    </div>
                  )}
                </div>

                <Separator className="my-6" />

                <div className="flex justify-center gap-4">
                  {candidate.linkedin && (
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            onClick={() => openSplitView(candidate.linkedin!, `${candidate.name} - LinkedIn`, 'linkedin')}
                            className="text-muted-foreground hover:text-blue-600 transition-colors flex items-center gap-1 group p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-950"
                          >
                            <Linkedin className="w-5 h-5" />
                            <PanelRightOpen className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Open LinkedIn in split view</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  )}
                  {candidate.github && (
                    <a
                      href={candidate.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                  {candidate.website && (
                    <a
                      href={candidate.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                </div>

                {candidate.email && (
                  <Button
                    className="w-full mt-6 gradient-bg text-white"
                    size="lg"
                    onClick={() => window.open(`mailto:${candidate.email}`, '_blank')}
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Contact Candidate
                  </Button>
                )}
              </Card>

              {/* Skills Card */}
              {candidate.skills && candidate.skills.length > 0 && (
                <Card className="p-6 glass-morphism">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {candidate.skills.map((skill, index) => (
                      <Badge key={index} variant="secondary">
                        {skill.name}
                        {skill.yearsOfExperience && (
                          <span className="ml-1 text-xs opacity-70">
                            ({skill.yearsOfExperience}y)
                          </span>
                        )}
                      </Badge>
                    ))}
                  </div>
                </Card>
              )}

              {/* Tags Card */}
              {candidate.tags && candidate.tags.length > 0 && (
                <Card className="p-6 glass-morphism">
                  <h3 className="font-semibold mb-4">Matching Criteria</h3>
                  <div className="flex flex-wrap gap-2">
                    {candidate.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </Card>
              )}
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* AI Summary */}
              {(candidate.aiSummary || candidate.summary) && (
                <Card className="p-6 glass-morphism gradient-bg">
                  <div className="flex items-start gap-3 text-white">
                    <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
                      <Star className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">
                        {candidate.aiSummary ? 'AI Analysis' : 'Summary'}
                      </h3>
                      <p className="text-sm opacity-90">
                        {candidate.aiSummary || candidate.summary}
                      </p>
                    </div>
                  </div>
                </Card>
              )}

              {/* Tabs */}
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="experience">Experience</TabsTrigger>
                  <TabsTrigger value="education">Education</TabsTrigger>
                  <TabsTrigger value="notes" className="flex items-center gap-1">
                    <MessageCircle className="w-3 h-3" />
                    Notes
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                  <Card className="p-6 glass-morphism">
                    <h3 className="font-semibold mb-4">About</h3>
                    <p className="text-muted-foreground">
                      {candidate.summary || `${candidate.title} at ${candidate.company}`}
                    </p>
                  </Card>

                  {/* Source Information */}
                  <Card className="p-6 glass-morphism">
                    <h3 className="font-semibold mb-4">Profile Information</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Source</span>
                        <span className="font-medium capitalize">{candidate.source}</span>
                      </div>
                      {candidate.lastUpdated && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Last Updated</span>
                          <span className="font-medium">
                            {new Date(candidate.lastUpdated).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Match Score</span>
                        <span className="font-medium">{candidate.matchScore}%</span>
                      </div>
                    </div>
                  </Card>
                </TabsContent>

                <TabsContent value="experience" className="space-y-4">
                  {candidate.experience && candidate.experience.length > 0 ? (
                    candidate.experience.map((exp) => (
                      <Card key={exp.id} className="p-6 glass-morphism">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="font-semibold text-lg">{exp.title}</h3>
                            <p className="text-muted-foreground">{exp.company}</p>
                            <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(exp.startDate).toLocaleDateString('en-US', {
                                month: 'short',
                                year: 'numeric',
                              })}
                              {' - '}
                              {exp.current
                                ? 'Present'
                                : exp.endDate
                                  ? new Date(exp.endDate).toLocaleDateString('en-US', {
                                      month: 'short',
                                      year: 'numeric',
                                    })
                                  : 'Present'}
                            </p>
                          </div>
                          {exp.location && <Badge variant="outline">{exp.location}</Badge>}
                        </div>

                        <p className="text-muted-foreground mb-4">{exp.description}</p>

                        {exp.achievements && exp.achievements.length > 0 && (
                          <div className="space-y-2 mb-4">
                            <h4 className="text-sm font-semibold">Key Achievements:</h4>
                            <ul className="space-y-2">
                              {exp.achievements.map((achievement, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-sm">
                                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                                  <span className="text-muted-foreground">{achievement}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {exp.technologies && exp.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {exp.technologies.map((tech, idx) => (
                              <Badge key={idx} variant="secondary">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </Card>
                    ))
                  ) : (
                    <Card className="p-6 glass-morphism text-center">
                      <p className="text-muted-foreground">
                        No detailed experience information available for this candidate.
                      </p>
                    </Card>
                  )}
                </TabsContent>

                <TabsContent value="education" className="space-y-4">
                  {candidate.education && candidate.education.length > 0 ? (
                    candidate.education.map((edu) => (
                      <Card key={edu.id} className="p-6 glass-morphism">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center text-white">
                            <GraduationCap className="w-6 h-6" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg">
                              {edu.degree} in {edu.field}
                            </h3>
                            <p className="text-muted-foreground">{edu.institution}</p>
                            <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(edu.startDate).getFullYear()} - {edu.endDate ? new Date(edu.endDate).getFullYear() : 'Present'}
                            </p>
                            {edu.gpa && (
                              <p className="text-sm text-muted-foreground mt-2">
                                GPA: {edu.gpa}/4.0
                              </p>
                            )}
                            {edu.honors && edu.honors.length > 0 && (
                              <div className="flex flex-wrap gap-2 mt-3">
                                {edu.honors.map((honor, idx) => (
                                  <Badge key={idx} variant="secondary">
                                    {honor}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </Card>
                    ))
                  ) : (
                    <Card className="p-6 glass-morphism text-center">
                      <p className="text-muted-foreground">
                        No education information available for this candidate.
                      </p>
                    </Card>
                  )}
                </TabsContent>

                <TabsContent value="notes" className="space-y-4">
                  <CommentSection candidateId={candidate.id} />
                </TabsContent>
              </Tabs>
            </motion.div>
          </div>
        </div>
      </div>
      </motion.div>

      {/* Split View Panel - Fixed on right */}
      <div className={cn(
        "fixed top-0 right-0 h-screen z-40 transition-all duration-300",
        isOpen ? "w-1/2" : "w-0"
      )}>
        <SplitViewPanel
          url={splitView.url}
          title={splitView.title || undefined}
          onClose={closeSplitView}
        />
      </div>
    </div>
  );
}

export default function CandidateProfilePage() {
  return (
    <SplitViewProvider>
      <CandidateProfileContent />
    </SplitViewProvider>
  );
}
