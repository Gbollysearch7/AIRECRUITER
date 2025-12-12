export interface Comment {
  id: string;
  candidateId: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  content: string;
  mentions: Mention[];
  createdAt: Date;
  updatedAt: Date;
  parentId?: string; // For nested replies
  reactions: Reaction[];
}

export interface Mention {
  userId: string;
  userName: string;
  startIndex: number;
  endIndex: number;
}

export interface Reaction {
  emoji: string;
  userId: string;
  userName: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'admin' | 'recruiter' | 'viewer';
}

// Mock team members for @mentions
export const mockTeamMembers: TeamMember[] = [
  {
    id: 'user-1',
    name: 'Sarah Chen',
    email: 'sarah@talist.ai',
    role: 'admin',
  },
  {
    id: 'user-2',
    name: 'Marcus Johnson',
    email: 'marcus@talist.ai',
    role: 'recruiter',
  },
  {
    id: 'user-3',
    name: 'Emily Rodriguez',
    email: 'emily@talist.ai',
    role: 'recruiter',
  },
  {
    id: 'user-4',
    name: 'Alex Kim',
    email: 'alex@talist.ai',
    role: 'viewer',
  },
  {
    id: 'user-5',
    name: 'Jordan Taylor',
    email: 'jordan@talist.ai',
    role: 'recruiter',
  },
];
