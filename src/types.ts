export interface Lesson {
  id: string;
  course_id?: string;
  title: string;
  duration: string;
  type?: 'video' | 'exercise' | 'article';
  videoUrl?: string;
  content: string;
  codeSnippet?: string;
  completed?: boolean;
}

export interface Course {
  id: string;
  title: string;
  slug?: string;
  category: string;
  level: string;
  description: string;
  coverImage: string;
  totalLessons: number;
  completedLessons: number;
  duration: string;
  rating?: number;
  instructor: string;
  lessons?: Lesson[];
  studentsCount?: number;
}

export interface AiChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  codeSnippet?: string;
  errorExplanation?: string;
}

export type SkillStatus = 'mastered' | 'in_progress' | 'needs_practice';

export interface SkillNode {
  id: string;
  title: string;
  category: string;
  status: SkillStatus;
  level: number;
  description: string;
  recommendedAction: string;
}

export interface AdaptivePlan {
  missedDays: number;
  newPace: string;
  adjustedDeadline: string;
  recommendation: string;
}

export interface UserProject {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  createdAt: string;
  likesCount?: number;
}

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  roleTitle?: string;
  goal?: string;
  avatar?: string;
  activeCourseId?: string;
  progressPercent?: number;
  streakDays?: number;
  learningGoal?: string;
  preferredLanguage?: string;
  adaptivePlan?: AdaptivePlan;
  plan?: {
    id: string;
    name: string;
    status: 'pending' | 'approved' | 'rejected' | 'cancelled';
    updated_at: string;
  };
  needsProfile?: boolean;
};

export const DEFAULT_USER: UserProfile = {
  id: 'user-default',
  name: 'علی رضایی',
  email: 'ali@kodevra.ai',
  roleTitle: 'توسعه‌دهنده نرم‌افزار',
  goal: 'تسلط بر توسعه نرم‌افزار و هوش مصنوعی',
  avatar: '/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg',
  activeCourseId: 'course-1',
  progressPercent: 68,
  streakDays: 5,
};
