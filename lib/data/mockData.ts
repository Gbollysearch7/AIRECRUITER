import { Candidate } from '../types/candidate';
import {
  PipelineStage,
  EmailTemplate,
  TemplateCategory,
  CandidateList,
  EmailSequence,
  SequenceCondition,
  SequenceAction,
  Communication,
  CommunicationType,
  CandidateNote,
  OutreachCampaign,
  TimelineEvent,
} from '../types/outreach';

// ============= MOCK CANDIDATES =============

export const mockCandidates: Candidate[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    title: 'Senior React Developer',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    email: 'sarah.j@techcorp.com',
    linkedin: 'https://linkedin.com/in/sarahjohnson',
    github: 'https://github.com/sarahjohnson',
    avatar: '',
    summary:
      'Experienced React developer with 6+ years building scalable web applications. Passionate about clean code and user experience. Led the frontend team for 2 major product launches.',
    aiSummary:
      'Highly skilled senior developer with proven leadership in React ecosystem. Strong background in scalable architecture and team mentorship. Excellent communication skills.',
    skills: [
      { name: 'React', category: 'technical', level: 'expert', yearsOfExperience: 6 },
      { name: 'TypeScript', category: 'technical', level: 'expert', yearsOfExperience: 5 },
      { name: 'Next.js', category: 'technical', level: 'advanced', yearsOfExperience: 3 },
      { name: 'Node.js', category: 'technical', level: 'advanced', yearsOfExperience: 4 },
      { name: 'AWS', category: 'technical', level: 'intermediate', yearsOfExperience: 3 },
      { name: 'Team Leadership', category: 'soft', level: 'advanced' },
    ],
    experience: [
      {
        id: 'exp1',
        title: 'Senior React Developer',
        company: 'TechCorp',
        location: 'San Francisco, CA',
        startDate: new Date('2021-01-01'),
        endDate: undefined,
        current: true,
        description:
          'Leading frontend development for core product. Managing team of 5 engineers.',
        achievements: [
          'Reduced bundle size by 40% through code splitting',
          'Increased page speed score from 65 to 95',
          'Mentored 3 junior developers',
        ],
        technologies: ['React', 'TypeScript', 'Next.js', 'GraphQL', 'AWS'],
      },
    ],
    education: [
      {
        id: 'edu1',
        degree: 'Bachelor of Science',
        field: 'Computer Science',
        institution: 'Stanford University',
        startDate: new Date('2013-09-01'),
        endDate: new Date('2017-06-01'),
        gpa: 3.8,
      },
    ],
    matchScore: 95,
    lastUpdated: new Date(),
    source: 'exa',
    tags: ['react', 'senior', 'leadership'],
    pipelineStage: PipelineStage.RESPONDED,
    lastContacted: new Date('2025-01-15'),
    nextFollowUp: new Date('2025-01-22'),
    assignedTo: 'recruiter-1',
    listIds: ['list-1', 'list-3'],
    responseStatus: 'interested',
  },
  {
    id: '2',
    name: 'Michael Chen',
    title: 'Full Stack Engineer',
    company: 'StartupXYZ',
    location: 'New York, NY',
    email: 'michael.c@startupxyz.com',
    linkedin: 'https://linkedin.com/in/michaelchen',
    github: 'https://github.com/michaelchen',
    avatar: '',
    summary:
      'Full-stack engineer specializing in React, Node.js, and cloud architecture. Built products used by millions. Strong focus on performance and scalability.',
    aiSummary:
      'Versatile full-stack developer with impressive track record in high-traffic applications. Excellent problem-solving skills and product mindset.',
    skills: [
      { name: 'React', category: 'technical', level: 'advanced', yearsOfExperience: 4 },
      { name: 'JavaScript', category: 'technical', level: 'expert', yearsOfExperience: 6 },
      { name: 'Python', category: 'technical', level: 'advanced', yearsOfExperience: 4 },
      { name: 'Docker', category: 'technical', level: 'advanced', yearsOfExperience: 3 },
      { name: 'MongoDB', category: 'technical', level: 'advanced', yearsOfExperience: 4 },
    ],
    experience: [],
    education: [],
    matchScore: 88,
    lastUpdated: new Date(),
    source: 'exa',
    tags: ['full-stack', 'scalability'],
    pipelineStage: PipelineStage.CONTACTED,
    lastContacted: new Date('2025-01-18'),
    nextFollowUp: new Date('2025-01-25'),
    assignedTo: 'recruiter-1',
    listIds: ['list-1'],
    responseStatus: 'no_response',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    title: 'Frontend Developer',
    company: 'DesignHub',
    location: 'Austin, TX',
    email: 'emily.r@designhub.com',
    linkedin: 'https://linkedin.com/in/emilyrodriguez',
    avatar: '',
    summary:
      'Creative frontend developer with a keen eye for design. Specializing in React, animations, and accessible web experiences. Passionate about pixel-perfect implementations.',
    skills: [
      { name: 'React', category: 'technical', level: 'advanced', yearsOfExperience: 3 },
      { name: 'CSS', category: 'technical', level: 'expert', yearsOfExperience: 5 },
      { name: 'Framer Motion', category: 'technical', level: 'advanced', yearsOfExperience: 2 },
      { name: 'Figma', category: 'technical', level: 'advanced', yearsOfExperience: 4 },
      { name: 'Accessibility', category: 'technical', level: 'advanced', yearsOfExperience: 3 },
    ],
    experience: [],
    education: [],
    matchScore: 82,
    lastUpdated: new Date(),
    source: 'exa',
    tags: ['frontend', 'design', 'a11y'],
    pipelineStage: PipelineStage.SCREENING,
    lastContacted: new Date('2025-01-17'),
    nextFollowUp: new Date('2025-01-24'),
    assignedTo: 'recruiter-2',
    listIds: ['list-2'],
    responseStatus: 'responded',
  },
  {
    id: '4',
    name: 'David Kim',
    title: 'React Native Developer',
    company: 'MobileFirst',
    location: 'Seattle, WA',
    email: 'david.k@mobilefirst.com',
    github: 'https://github.com/davidkim',
    avatar: '',
    summary:
      'Mobile-focused developer with expertise in React Native. Built apps with millions of downloads across iOS and Android. Strong understanding of mobile UX patterns.',
    skills: [
      { name: 'React Native', category: 'technical', level: 'expert', yearsOfExperience: 5 },
      { name: 'React', category: 'technical', level: 'advanced', yearsOfExperience: 5 },
      { name: 'iOS', category: 'technical', level: 'intermediate', yearsOfExperience: 3 },
      { name: 'Android', category: 'technical', level: 'intermediate', yearsOfExperience: 3 },
    ],
    experience: [],
    education: [],
    matchScore: 79,
    lastUpdated: new Date(),
    source: 'exa',
    tags: ['mobile', 'react-native'],
    pipelineStage: PipelineStage.SOURCED,
    assignedTo: 'recruiter-1',
    listIds: ['list-1'],
    responseStatus: 'not_contacted',
  },
  {
    id: '5',
    name: 'Jennifer Lopez',
    title: 'Engineering Manager',
    company: 'BigTech Inc',
    location: 'Los Angeles, CA',
    email: 'j.lopez@bigtech.com',
    linkedin: 'https://linkedin.com/in/jenniferlopez-eng',
    avatar: '',
    summary:
      'Engineering manager with 10+ years of experience. Led teams of 15+ engineers. Expert in scaling frontend teams and building technical roadmaps.',
    skills: [
      { name: 'React', category: 'technical', level: 'expert', yearsOfExperience: 8 },
      { name: 'Team Leadership', category: 'soft', level: 'expert' },
      { name: 'Technical Roadmaps', category: 'soft', level: 'expert' },
      { name: 'Agile', category: 'other', level: 'expert' },
    ],
    experience: [],
    education: [],
    matchScore: 92,
    lastUpdated: new Date(),
    source: 'exa',
    tags: ['management', 'leadership', 'senior'],
    pipelineStage: PipelineStage.INTERVIEWING,
    lastContacted: new Date('2025-01-10'),
    nextFollowUp: new Date('2025-01-20'),
    assignedTo: 'recruiter-2',
    listIds: ['list-3'],
    responseStatus: 'interested',
  },
];

// ============= EMAIL TEMPLATES =============

export const mockEmailTemplates: EmailTemplate[] = [
  {
    id: 'template-1',
    name: 'Initial Outreach - Senior Engineers',
    subject: 'Exciting opportunity at {{companyName}}',
    body: `Hi {{firstName}},

I came across your profile and was impressed by your work at {{company}}, particularly your experience with {{skill}}.

We're building an incredible team at {{companyName}} and I think you'd be a great fit for our {{jobTitle}} role. We're working on {{projectDescription}} and looking for someone with your expertise.

Would you be open to a quick 15-minute call this week to learn more?

Best regards,
{{recruiterName}}`,
    category: TemplateCategory.INITIAL_OUTREACH,
    createdBy: 'recruiter-1',
    createdAt: new Date('2025-01-01'),
    updatedAt: new Date('2025-01-01'),
    isShared: true,
    usageCount: 47,
    openRate: 68.5,
    responseRate: 22.3,
    variables: [
      { key: 'firstName', label: 'First Name', required: true },
      { key: 'company', label: 'Current Company', required: true },
      { key: 'skill', label: 'Key Skill', required: true },
      { key: 'companyName', label: 'Hiring Company', required: true },
      { key: 'jobTitle', label: 'Job Title', required: true },
      { key: 'projectDescription', label: 'Project Description', required: false },
      { key: 'recruiterName', label: 'Recruiter Name', required: true },
    ],
  },
  {
    id: 'template-2',
    name: 'Follow-up (No Response)',
    subject: 'Re: Exciting opportunity at {{companyName}}',
    body: `Hi {{firstName}},

Just wanted to follow up on my previous email about the {{jobTitle}} role at {{companyName}}.

I know you're probably busy, but I'd love to share more details about this opportunity. We're offering:
- Competitive salary ({{salaryRange}})
- Remote-first culture
- Cutting-edge tech stack
- Opportunity to work on {{projectType}}

Even if you're not interested, I'd appreciate a quick response so I can stop bothering you! 😊

Thanks,
{{recruiterName}}`,
    category: TemplateCategory.FOLLOW_UP,
    createdBy: 'recruiter-1',
    createdAt: new Date('2025-01-05'),
    updatedAt: new Date('2025-01-05'),
    isShared: true,
    usageCount: 32,
    openRate: 55.2,
    responseRate: 18.7,
    variables: [
      { key: 'firstName', label: 'First Name', required: true },
      { key: 'companyName', label: 'Hiring Company', required: true },
      { key: 'jobTitle', label: 'Job Title', required: true },
      { key: 'salaryRange', label: 'Salary Range', required: false },
      { key: 'projectType', label: 'Project Type', required: false },
      { key: 'recruiterName', label: 'Recruiter Name', required: true },
    ],
  },
  {
    id: 'template-3',
    name: 'Interview Request',
    subject: 'Next steps - {{companyName}} {{jobTitle}} role',
    body: `Hi {{firstName}},

Thank you for your interest in the {{jobTitle}} position at {{companyName}}!

I'd love to schedule a technical interview with our engineering team. The interview will be approximately 60 minutes and cover:
- Your experience with {{techStack}}
- System design discussion
- Coding assessment
- Q&A about the role and team

Are you available any of these times next week?
- {{timeSlot1}}
- {{timeSlot2}}
- {{timeSlot3}}

Looking forward to speaking with you!

Best,
{{recruiterName}}`,
    category: TemplateCategory.INTERVIEW_REQUEST,
    createdBy: 'recruiter-2',
    createdAt: new Date('2025-01-08'),
    updatedAt: new Date('2025-01-08'),
    isShared: true,
    usageCount: 18,
    openRate: 92.1,
    responseRate: 78.4,
    variables: [
      { key: 'firstName', label: 'First Name', required: true },
      { key: 'companyName', label: 'Hiring Company', required: true },
      { key: 'jobTitle', label: 'Job Title', required: true },
      { key: 'techStack', label: 'Tech Stack', required: true },
      { key: 'timeSlot1', label: 'Time Slot 1', required: true },
      { key: 'timeSlot2', label: 'Time Slot 2', required: true },
      { key: 'timeSlot3', label: 'Time Slot 3', required: true },
      { key: 'recruiterName', label: 'Recruiter Name', required: true },
    ],
  },
];

// ============= EMAIL SEQUENCES =============

export const mockEmailSequences: EmailSequence[] = [
  {
    id: 'sequence-1',
    name: 'Senior Engineer Outreach - 5 Day Sequence',
    description: 'Automated follow-up sequence for senior engineering roles',
    steps: [
      {
        id: 'step-1',
        order: 1,
        templateId: 'template-1',
        delayDays: 0,
        condition: SequenceCondition.ALWAYS,
        actionOnReply: SequenceAction.COMPLETE,
      },
      {
        id: 'step-2',
        order: 2,
        templateId: 'template-2',
        delayDays: 3,
        condition: SequenceCondition.NO_REPLY,
        actionOnReply: SequenceAction.COMPLETE,
      },
      {
        id: 'step-3',
        order: 3,
        templateId: 'template-2',
        delayDays: 5,
        condition: SequenceCondition.NO_REPLY,
        actionOnReply: SequenceAction.COMPLETE,
      },
    ],
    createdBy: 'recruiter-1',
    createdAt: new Date('2025-01-01'),
    updatedAt: new Date('2025-01-01'),
    isActive: true,
    enrolledCount: 23,
    completedCount: 8,
    openRate: 68.5,
    responseRate: 34.8,
    unsubscribeRate: 4.3,
  },
  {
    id: 'sequence-2',
    name: 'Product Manager Outreach',
    description: 'Sequence for product management candidates',
    steps: [
      {
        id: 'step-pm-1',
        order: 1,
        templateId: 'template-1',
        delayDays: 0,
        condition: SequenceCondition.ALWAYS,
        actionOnReply: SequenceAction.COMPLETE,
      },
      {
        id: 'step-pm-2',
        order: 2,
        templateId: 'template-2',
        delayDays: 4,
        condition: SequenceCondition.NO_REPLY,
        actionOnReply: SequenceAction.COMPLETE,
      },
    ],
    createdBy: 'recruiter-1',
    createdAt: new Date('2025-01-05'),
    updatedAt: new Date('2025-01-10'),
    isActive: true,
    enrolledCount: 15,
    completedCount: 6,
    openRate: 72.3,
    responseRate: 40.0,
    unsubscribeRate: 2.1,
  },
  {
    id: 'sequence-3',
    name: 'Executive Recruiter Sequence',
    description: 'Premium outreach for C-level candidates',
    steps: [
      {
        id: 'step-exec-1',
        order: 1,
        templateId: 'template-1',
        delayDays: 0,
        condition: SequenceCondition.ALWAYS,
        actionOnReply: SequenceAction.COMPLETE,
      },
    ],
    createdBy: 'recruiter-2',
    createdAt: new Date('2025-01-10'),
    updatedAt: new Date('2025-01-15'),
    isActive: false,
    enrolledCount: 8,
    completedCount: 3,
    openRate: 85.0,
    responseRate: 50.0,
    unsubscribeRate: 0.0,
  },
];

// ============= CANDIDATE LISTS =============

export const mockCandidateLists: CandidateList[] = [
  {
    id: 'list-1',
    name: 'Senior React Developers - Q1 2025',
    description: 'High-priority candidates for our React team expansion',
    candidateIds: ['1', '2', '4'],
    createdBy: 'recruiter-1',
    createdAt: new Date('2025-01-01'),
    updatedAt: new Date('2025-01-18'),
    isShared: false,
    tags: ['react', 'senior', 'q1-2025'],
    color: 'blue',
    icon: 'users',
  },
  {
    id: 'list-2',
    name: 'Frontend Specialists',
    description: 'Candidates with strong UI/UX and design skills',
    candidateIds: ['3'],
    createdBy: 'recruiter-2',
    createdAt: new Date('2025-01-05'),
    updatedAt: new Date('2025-01-17'),
    isShared: true,
    sharedWith: ['recruiter-1', 'recruiter-3'],
    tags: ['frontend', 'design'],
    color: 'purple',
    icon: 'palette',
  },
  {
    id: 'list-3',
    name: 'Leadership Roles',
    description: 'Engineering managers and tech leads',
    candidateIds: ['1', '5'],
    createdBy: 'recruiter-2',
    createdAt: new Date('2025-01-10'),
    updatedAt: new Date('2025-01-15'),
    isShared: false,
    tags: ['leadership', 'management'],
    color: 'orange',
    icon: 'briefcase',
  },
];

// ============= COMMUNICATIONS =============

export const mockCommunications: Record<string, Communication[]> = {
  '1': [
    {
      id: 'comm-1',
      candidateId: '1',
      type: CommunicationType.EMAIL_SENT,
      direction: 'sent',
      subject: 'Exciting opportunity at TechStartup',
      body: 'Hi Sarah, I came across your profile...',
      timestamp: new Date('2025-01-15T10:30:00'),
      from: 'recruiter@company.com',
      to: 'sarah.j@techcorp.com',
      metadata: {
        opened: true,
        openedAt: new Date('2025-01-15T14:22:00'),
        clicked: true,
        clickedAt: new Date('2025-01-15T14:25:00'),
        templateId: 'template-1',
      },
    },
    {
      id: 'comm-2',
      candidateId: '1',
      type: CommunicationType.EMAIL_RECEIVED,
      direction: 'received',
      subject: 'Re: Exciting opportunity at TechStartup',
      body: "Hi! Thanks for reaching out. I'd love to learn more about this opportunity...",
      timestamp: new Date('2025-01-15T16:45:00'),
      from: 'sarah.j@techcorp.com',
      to: 'recruiter@company.com',
    },
    {
      id: 'comm-3',
      candidateId: '1',
      type: CommunicationType.NOTE,
      body: 'Very interested in the role. Mentioned she\'s looking for new challenges. Scheduling call for next week.',
      timestamp: new Date('2025-01-15T17:00:00'),
      from: 'recruiter-1',
      to: '1',
    },
  ],
  '2': [
    {
      id: 'comm-4',
      candidateId: '2',
      type: CommunicationType.EMAIL_SENT,
      direction: 'sent',
      subject: 'Exciting opportunity at TechStartup',
      body: 'Hi Michael, I came across your profile...',
      timestamp: new Date('2025-01-18T09:15:00'),
      from: 'recruiter@company.com',
      to: 'michael.c@startupxyz.com',
      metadata: {
        opened: true,
        openedAt: new Date('2025-01-18T11:30:00'),
        clicked: false,
        templateId: 'template-1',
      },
    },
  ],
};

// ============= NOTES =============

export const mockNotes: Record<string, CandidateNote[]> = {
  '1': [
    {
      id: 'note-1',
      candidateId: '1',
      content:
        'Had a great conversation. Very interested in the role. Strong technical background and great communication skills. Mentioned she\'s currently interviewing at 2 other companies but we\'re her top choice.',
      createdBy: 'recruiter-1',
      createdAt: new Date('2025-01-16T14:30:00'),
      updatedAt: new Date('2025-01-16T14:30:00'),
      isPinned: true,
    },
    {
      id: 'note-2',
      candidateId: '1',
      content: 'Salary expectations: $180k-$200k base + equity',
      createdBy: 'recruiter-1',
      createdAt: new Date('2025-01-16T14:35:00'),
      updatedAt: new Date('2025-01-16T14:35:00'),
      isPinned: false,
    },
  ],
  '3': [
    {
      id: 'note-3',
      candidateId: '3',
      content:
        'Portfolio is impressive. Has a strong eye for design and animations. Would be great for our design-focused projects.',
      createdBy: 'recruiter-2',
      createdAt: new Date('2025-01-17T11:00:00'),
      updatedAt: new Date('2025-01-17T11:00:00'),
      isPinned: false,
    },
  ],
};

// ============= CAMPAIGNS =============

export const mockCampaigns = [
  {
    id: 'campaign-1',
    name: 'Q1 Senior Engineer Hiring Push',
    description: 'Initial outreach to senior React developers for Q1 expansion',
    type: 'sequence',
    status: 'active',
    sequenceId: 'sequence-1',
    candidateListIds: ['list-1'],
    createdBy: 'recruiter-1',
    createdAt: new Date('2025-01-01'),
    scheduledAt: new Date('2025-01-02'),
    template: { name: 'Senior Engineer Outreach' },
    targetList: { name: 'SF Bay Area Engineers' },
    analytics: {
      total: 30,
      sent: 23,
      opened: 18,
      clicked: 12,
      replied: 8,
      bounced: 1,
    },
    stats: {
      totalSent: 23,
      totalOpened: 18,
      totalClicked: 12,
      totalReplied: 8,
      totalBounced: 1,
      totalUnsubscribed: 1,
      openRate: 78.3,
      clickRate: 52.2,
      responseRate: 34.8,
    },
  },
  {
    id: 'campaign-2',
    name: 'Frontend Specialist Outreach',
    description: 'Targeted outreach to frontend developers with strong design skills',
    type: 'one-time',
    status: 'completed',
    templateId: 'template-1',
    candidateListIds: ['list-2'],
    createdBy: 'recruiter-2',
    createdAt: new Date('2025-01-05'),
    scheduledAt: new Date('2025-01-06'),
    completedAt: new Date('2025-01-10'),
    template: { name: 'Frontend Developer Template' },
    targetList: { name: 'Design-Focused Frontend Devs' },
    analytics: {
      total: 10,
      sent: 8,
      opened: 6,
      clicked: 4,
      replied: 3,
      bounced: 0,
    },
    stats: {
      totalSent: 8,
      totalOpened: 6,
      totalClicked: 4,
      totalReplied: 3,
      totalBounced: 0,
      totalUnsubscribed: 0,
      openRate: 75.0,
      clickRate: 50.0,
      responseRate: 37.5,
    },
  },
];

// ============= TIMELINE EVENTS =============

export const mockTimelineEvents: Record<string, TimelineEvent[]> = {
  '1': [
    {
      id: 'event-1',
      candidateId: '1',
      type: 'stage_change',
      title: 'Moved to Responded',
      description: 'Candidate replied to initial outreach email',
      timestamp: new Date('2025-01-15T16:45:00'),
      actorId: 'system',
      actorName: 'System',
      metadata: { fromStage: 'contacted', toStage: 'responded' },
      icon: 'arrow-right',
      color: 'green',
    },
    {
      id: 'event-2',
      candidateId: '1',
      type: 'email',
      title: 'Received email reply',
      description: 'Expressed interest in the role',
      timestamp: new Date('2025-01-15T16:45:00'),
      actorId: '1',
      actorName: 'Sarah Johnson',
      metadata: { subject: 'Re: Exciting opportunity at TechStartup' },
      icon: 'mail',
      color: 'blue',
    },
    {
      id: 'event-3',
      candidateId: '1',
      type: 'note',
      title: 'Note added',
      description: 'Very interested in the role...',
      timestamp: new Date('2025-01-15T17:00:00'),
      actorId: 'recruiter-1',
      actorName: 'John Recruiter',
      icon: 'sticky-note',
      color: 'yellow',
    },
    {
      id: 'event-4',
      candidateId: '1',
      type: 'email',
      title: 'Sent initial outreach',
      timestamp: new Date('2025-01-15T10:30:00'),
      actorId: 'recruiter-1',
      actorName: 'John Recruiter',
      metadata: { subject: 'Exciting opportunity at TechStartup', opened: true },
      icon: 'send',
      color: 'blue',
    },
    {
      id: 'event-5',
      candidateId: '1',
      type: 'list_add',
      title: 'Added to list',
      description: 'Added to "Senior React Developers - Q1 2025"',
      timestamp: new Date('2025-01-15T09:00:00'),
      actorId: 'recruiter-1',
      actorName: 'John Recruiter',
      icon: 'list',
      color: 'purple',
    },
  ],
};
