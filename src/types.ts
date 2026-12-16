export interface Lesson {
  id: string;
  course_id: string;
  title: string;
  duration: string;
  type: 'video' | 'exercise' | 'quiz';
  completed: boolean;
  content: string;
  codeSnippet?: string;
}

export type CourseLevel = 'beginner' | 'intermediate' | 'advanced';

export const LEVEL_LABELS: Record<CourseLevel, string> = {
  beginner: 'مبتدی',
  intermediate: 'متوسط',
  advanced: 'پیشرفته',
};

export interface Course {
  id: string;
  title: string;
  slug: string;
  category: string;
  level: CourseLevel;
  description: string;
  coverImage: string;
  totalLessons: number;
  completedLessons: number;
  duration: string;
  rating: number;
  instructor: string;
}

export interface AiChatMessage {
  id?: string;
  role: 'user' | 'assistant';
  content: string;
  created_at?: string;
}

export interface UserProgress {
  id?: string;
  course_id: string;
  progress_percent: number;
  streak_days: number;
  completed_lessons: string[];
}

export interface Subscription {
  id?: string;
  plan: 'free' | 'pro' | 'business';
  status: 'active' | 'expired';
  expires_at?: string;
}

export interface StudentUser {
  id: string;
  name: string;
  email: string;
  level: string;
  activeCourseId: string;
  progressPercent: number;
  streakDays: number;
  avatar: string;
}
