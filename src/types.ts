export type PersonaId = 'ali' | 'sara';

export interface Persona {
  id: PersonaId;
  name: string;
  age: number;
  roleTitle: string;
  goal: string;
  painPoint: string;
  avatar: string;
  activeCourseId: string;
  progressPercent: number;
  streakDays: number;
}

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
  persona_id: PersonaId;
  course_id: string;
  progress_percent: number;
  streak_days: number;
  completed_lessons: string[];
}

export interface Subscription {
  id?: string;
  persona_id: PersonaId;
  plan: 'free' | 'pro' | 'business';
  status: 'active' | 'expired';
  expires_at?: string;
}
