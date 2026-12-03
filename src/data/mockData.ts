import { Persona, Course, Lesson } from '../types';

export const INITIAL_PERSONAS: Persona[] = [
  {
    id: 'ali',
    name: 'علی',
    age: 18,
    roleTitle: 'دانشجوی علاقه‌مند به ورود به بازار کار',
    goal: 'ورود سریع به بازار کار فرانت‌اند و رفع گیجی در میان منابع آموزشی',
    painPoint: 'کمبود وقت و سردرگمی میان هزاران مقاله و ویدئوی پراکنده',
    avatar: '/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg',
    activeCourseId: 'course-1',
    progressPercent: 45,
    streakDays: 5
  },
  {
    id: 'sara',
    name: 'سارا',
    age: 26,
    roleTitle: 'کارمند پاره‌وقت در جستجوی تغییر شغل',
    goal: 'تسلط بر پایتون و هوش مصنوعی برای تغییر شغل در نیمه‌شب‌ها',
    painPoint: 'نبود مربی یا راهنمای رفع باگ در ساعت ۲ نصفه‌شب',
    avatar: '/__l5e/assets-v1/1976ccb6-1d2e-4dd1-8031-88f332e16f8a/prototype-finance.jpg',
    activeCourseId: 'course-2',
    progressPercent: 70,
    streakDays: 12
  }
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'course-1',
    title: 'جاوااسکریپت مقدماتی تا پیشرفته',
    slug: 'javascript-mastery',
    category: 'برنامه‌نویسی وب',
    level: 'مبتدی',
    description: 'یادگیری اصولی جاوااسکریپت از صفر، DOM، ای‌اس‌اکس، توابع پیشرفته و ساخت برنامه‌های تعاملی.',
    coverImage: '/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg',
    totalLessons: 18,
    completedLessons: 8,
    duration: '۲۴ ساعت',
    rating: 4.9,
    instructor: 'دکتر امین راد'
  },
  {
    id: 'course-2',
    title: 'پایتون و هوش مصنوعی کاربردی',
    slug: 'python-ai',
    category: 'هوش مصنوعی و داده',
    level: 'متوسط',
    description: 'آموزش پایتون، کتابخانه‌های داده، یادگیری ماشین و ساخت چت‌بات‌های هوشمند شخصی.',
    coverImage: '/__l5e/assets-v1/1976ccb6-1d2e-4dd1-8031-88f332e16f8a/prototype-finance.jpg',
    totalLessons: 24,
    completedLessons: 17,
    duration: '۳۲ ساعت',
    rating: 4.95,
    instructor: 'سارا ناصری'
  },
  {
    id: 'course-3',
    title: 'ری‌اکت و نکست‌جی‌اس پیشرفته (React & Next.js)',
    slug: 'react-nextjs',
    category: 'فرانت‌اند پیشرفته',
    level: 'پیشرفته',
    description: 'تسلط بر رندرینگ سرور ساید، مدیریت استیت پیشرفته، Tailwind CSS و استقرار پروژه‌های سازمانی.',
    coverImage: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    totalLessons: 20,
    completedLessons: 4,
    duration: '۳۶ ساعت',
    rating: 4.88,
    instructor: 'کسری مهدوی'
  }
];

export const INITIAL_LESSONS: Lesson[] = [
  {
    id: 'les-1',
    course_id: 'course-1',
    title: 'آشنایی با متغیرها و انواع داده‌ها در JS',
    duration: '۲۵ دقیقه',
    type: 'video',
    completed: true,
    content: 'در این درس یاد می‌گیرید چگونه متغیرها را با let، const و var تعریف کنید و تفاوت انواع داده‌های اولیه را بشناسید.',
    codeSnippet: 'const greeting = "سلام kodevra.ai";\nconsole.log(greeting);'
  },
  {
    id: 'les-2',
    course_id: 'course-1',
    title: 'توابع (Functions) و اسکوپ متغیرها',
    duration: '۳۵ دقیقه',
    type: 'exercise',
    completed: true,
    content: 'توابع در جاوااسکریپت بلاک‌های سازنده برنامه‌های ما هستند. در این بخش توابع Arrow و Callback را بررسی می‌کنیم.',
    codeSnippet: 'const calculateBonus = (salary, rate) => {\n  return salary * rate;\n};\nconsole.log(calculateBonus(15000, 1.2));'
  },
  {
    id: 'les-3',
    course_id: 'course-1',
    title: 'کار با آرایه‌ها و متدهای Map و Filter',
    duration: '۴۰ دقیقه',
    type: 'video',
    completed: false,
    content: 'آرایه‌ها قلب تپنده دستکاری داده‌ها در فرانت‌اند هستند. چگونگی فیلتر و تبدیل آرایه‌ها را یاد بگیرید.',
    codeSnippet: 'const numbers = [1, 2, 3, 4, 5];\nconst doubled = numbers.map(n => n * 2);\nconsole.log(doubled);'
  },
  {
    id: 'les-4',
    course_id: 'course-2',
    title: 'مقدمه‌ای بر پایتون و سینتکس پایه',
    duration: '۳۰ دقیقه',
    type: 'video',
    completed: true,
    content: 'پایتون زبان محبوب هوش مصنوعی است. ساختار دندنتشن و تعریف توابع در پایتون بسیار ساده است.',
    codeSnippet: 'def welcome(name):\n    return f"خوش آمدید {name} به kodevra.ai"\nprint(welcome("سارا"))'
  },
  {
    id: 'les-5',
    course_id: 'course-2',
    title: 'ساخت توابع هوش مصنوعی با OpenAI API',
    duration: '۵۰ دقیقه',
    type: 'exercise',
    completed: false,
    content: 'چگونه درخواست‌های هوشمند به مدل‌های زبانی ارسال کنیم و پاسخ فارسی دریافت کنیم.',
    codeSnippet: 'import openai\nresponse = openai.ChatCompletion.create(\n  model="gpt-4",\n  messages=[{"role": "user", "content": "سلام"}]\n)'
  }
];

export const PERSONAS = INITIAL_PERSONAS;
export const COURSES = INITIAL_COURSES;
export const LESSONS = INITIAL_LESSONS;

export async function initializeDatabase() {
  return true;
}

export async function initializeDatabase() {
  return true;
}

export async function initializeDatabase() {
  return true;
}
