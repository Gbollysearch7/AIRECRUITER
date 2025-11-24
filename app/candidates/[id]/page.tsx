'use client';

import { useParams, useRouter } from 'next/navigation';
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
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';

export default function CandidateProfilePage() {
  const params = useParams();
  const router = useRouter();
  const candidateId = params.id;

  // Mock data - in production, fetch from API
  const candidate = {
    id: candidateId,
    name: 'Sarah Johnson',
    title: 'Senior React Developer',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    email: 'sarah.j@example.com',
    phone: '+1 (415) 555-0123',
    linkedin: 'https://linkedin.com/in/sarahjohnson',
    github: 'https://github.com/sarahjohnson',
    website: 'https://sarahjohnson.dev',
    avatar: '',
    matchScore: 95,
    summary:
      'Experienced React developer with 6+ years building scalable web applications. Passionate about clean code, user experience, and mentoring junior developers. Led teams of 5-8 engineers on multiple successful product launches.',
    aiSummary:
      'Sarah is an exceptional candidate with a proven track record in modern web development. Her expertise in React and TypeScript, combined with leadership experience, makes her ideal for senior engineering roles. She has successfully delivered multiple high-impact projects and demonstrates strong communication skills.',
    skills: [
      { name: 'React', category: 'technical', level: 'expert', yearsOfExperience: 6 },
      { name: 'TypeScript', category: 'technical', level: 'expert', yearsOfExperience: 5 },
      { name: 'Next.js', category: 'technical', level: 'advanced', yearsOfExperience: 4 },
      { name: 'Node.js', category: 'technical', level: 'advanced', yearsOfExperience: 5 },
      { name: 'AWS', category: 'technical', level: 'intermediate', yearsOfExperience: 3 },
      { name: 'Leadership', category: 'soft', level: 'advanced' },
      { name: 'Communication', category: 'soft', level: 'expert' },
    ],
    experience: [
      {
        id: '1',
        title: 'Senior React Developer',
        company: 'TechCorp',
        location: 'San Francisco, CA',
        startDate: new Date('2021-03-01'),
        endDate: undefined,
        current: true,
        description: 'Leading frontend development for enterprise SaaS platform',
        achievements: [
          'Led migration from Angular to React, improving performance by 40%',
          'Mentored team of 5 junior developers',
          'Implemented design system used across 10+ products',
        ],
        technologies: ['React', 'TypeScript', 'Next.js', 'GraphQL', 'AWS'],
      },
      {
        id: '2',
        title: 'React Developer',
        company: 'StartupXYZ',
        location: 'San Francisco, CA',
        startDate: new Date('2019-01-01'),
        endDate: new Date('2021-02-28'),
        current: false,
        description: 'Built consumer-facing web applications',
        achievements: [
          'Developed features used by 500K+ monthly active users',
          'Reduced page load times by 60%',
          'Implemented A/B testing framework',
        ],
        technologies: ['React', 'JavaScript', 'Redux', 'Node.js'],
      },
    ],
    education: [
      {
        id: '1',
        degree: 'Bachelor of Science',
        field: 'Computer Science',
        institution: 'Stanford University',
        location: 'Stanford, CA',
        startDate: new Date('2013-09-01'),
        endDate: new Date('2017-06-01'),
        gpa: 3.8,
        honors: ['Cum Laude', 'Dean\'s List'],
      },
    ],
    similarCandidates: [
      { id: '2', name: 'Michael Chen', title: 'Full Stack Engineer', matchScore: 88 },
      { id: '3', name: 'Emily Rodriguez', title: 'Frontend Developer', matchScore: 82 },
      { id: '4', name: 'David Kim', title: 'React Native Developer', matchScore: 79 },
    ],
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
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
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="w-4 h-4" />
                    {candidate.email}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="w-4 h-4" />
                    {candidate.phone}
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="flex justify-center gap-4">
                  {candidate.linkedin && (
                    <a
                      href={candidate.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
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

                <Button className="w-full mt-6 gradient-bg text-white" size="lg">
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Candidate
                </Button>
              </Card>

              {/* Skills Card */}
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
              <Card className="p-6 glass-morphism gradient-bg">
                <div className="flex items-start gap-3 text-white">
                  <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
                    <Star className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">AI Analysis</h3>
                    <p className="text-sm opacity-90">{candidate.aiSummary}</p>
                  </div>
                </div>
              </Card>

              {/* Tabs */}
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="experience">Experience</TabsTrigger>
                  <TabsTrigger value="education">Education</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                  <Card className="p-6 glass-morphism">
                    <h3 className="font-semibold mb-4">About</h3>
                    <p className="text-muted-foreground">{candidate.summary}</p>
                  </Card>

                  <Card className="p-6 glass-morphism">
                    <h3 className="font-semibold mb-4">Key Highlights</h3>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                        <span className="text-muted-foreground">
                          6+ years of experience with React and modern JavaScript
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                        <span className="text-muted-foreground">
                          Led teams of 5-8 engineers on multiple successful projects
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                        <span className="text-muted-foreground">
                          Strong expertise in TypeScript, Next.js, and AWS
                        </span>
                      </li>
                    </ul>
                  </Card>
                </TabsContent>

                <TabsContent value="experience" className="space-y-4">
                  {candidate.experience.map((exp) => (
                    <Card key={exp.id} className="p-6 glass-morphism">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-semibold text-lg">{exp.title}</h3>
                          <p className="text-muted-foreground">{exp.company}</p>
                          <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                            <Calendar className="w-3 h-3" />
                            {exp.startDate.toLocaleDateString('en-US', {
                              month: 'short',
                              year: 'numeric',
                            })}
                            {' - '}
                            {exp.current
                              ? 'Present'
                              : exp.endDate?.toLocaleDateString('en-US', {
                                  month: 'short',
                                  year: 'numeric',
                                })}
                          </p>
                        </div>
                        <Badge variant="outline">{exp.location}</Badge>
                      </div>

                      <p className="text-muted-foreground mb-4">{exp.description}</p>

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

                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, idx) => (
                          <Badge key={idx} variant="secondary">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="education" className="space-y-4">
                  {candidate.education.map((edu) => (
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
                            {edu.startDate.getFullYear()} - {edu.endDate?.getFullYear()}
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
                  ))}
                </TabsContent>
              </Tabs>

              {/* Similar Candidates */}
              <Card className="p-6 glass-morphism">
                <h3 className="font-semibold mb-4">Similar Candidates</h3>
                <div className="space-y-3">
                  {candidate.similarCandidates.map((similar) => (
                    <div
                      key={similar.id}
                      onClick={() => router.push(`/candidates/${similar.id}`)}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary/50 cursor-pointer transition-colors"
                    >
                      <div>
                        <p className="font-medium">{similar.name}</p>
                        <p className="text-sm text-muted-foreground">{similar.title}</p>
                      </div>
                      <Badge variant="outline">{similar.matchScore}% Match</Badge>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
