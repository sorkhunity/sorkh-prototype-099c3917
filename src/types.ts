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
  painPoint: string;
}

export type Persona = UserProfile;
export type PersonaId = string;
export const PERSONAS: UserProfile[] = [
  {
    id: 'user-1',
    name: 'کاربر گرامی',
    email: 'user@kodevra.ai',
    roleTitle: 'توسعه‌دهنده نرم‌افزار',
    goal: 'تسلط بر معماری پیشرفته و هوش مصنوعی',
    avatar: '/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg',
    activeCourseId: 'course-1',
    progressPercent: 45,
    streakDays: 5,
    painPoint: 'دسترسی سریع به راهکارها و پروژه‌های واقعی'
  }
];

export const DEFAULT_USER: UserProfile = PERSONAS[0];
