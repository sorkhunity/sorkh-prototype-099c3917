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
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  roleTitle: string;
  goal: string;
  avatar: string;
  activeCourseId: string;
  progressPercent: number;
  streakDays: number;
  painPoint?: string;
}

export type Persona = UserProfile;
