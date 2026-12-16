export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl?: string;
  content: string;
  completed?: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  level: string;
  coverImage: string;
  totalLessons: number;
  completedLessons: number;
  duration: string;
  instructor: string;
  lessons: Lesson[];
  rating?: number;
  studentsCount?: number;
}

export interface AiChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}
