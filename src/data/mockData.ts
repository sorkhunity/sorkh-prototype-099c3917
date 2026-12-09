import { Persona, Course, Lesson } from '../types';

export const INITIAL_PERSONAS: Persona[] = [
  {
    id: 'ali',
    name: 'کاربر عزیز',
    age: 22,
    roleTitle: 'توسعه‌دهنده ارشد آینده سی‌شارپ (.NET)',
    goal: 'تسلط کامل بر برنامه‌نویسی سی‌شارپ و معماری مدرن نرم‌افزار',
    painPoint: 'نیاز به راهنمایی دقیق، رفع خطای کدها و ساخت پروژه‌های سازمانی',
    avatar: '/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg',
    activeCourseId: 'course-csharp',
    progressPercent: 55,
    streakDays: 7
  },
  {
    id: 'sara',
    name: 'سارا',
    age: 26,
    roleTitle: 'مهندس نرم‌افزار و علاقه‌مند به بک‌اند',
    goal: 'یادگیری پیشرفته سی‌شارپ و وب‌پیمایش .NET Core',
    painPoint: 'نبود مربی یا راهنمای رفع باگ در ساعت‌های پایانی شب',
    avatar: '/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg',
    activeCourseId: 'course-csharp',
    progressPercent: 70,
    streakDays: 12
  }
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'course-csharp',
    title: 'دوره جامع و تخصصی برنامه‌نویسی سی‌شارپ (C#) و .NET Core',
    slug: 'csharp-dotnet-mastery',
    category: 'csharp_backend',
    level: 'intermediate',
    description: 'دوره پرچم‌دارkodevra.ai: آموزش جامع و تخصصی سی‌شارپ از مقدماتی تا پیشرفته، LINQ، Entity Framework Core، معماری Clean Architecture و ساخت وب‌سرویس‌های مقیاس‌پذیر Web API.',
    coverImage: '/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg',
    totalLessons: 32,
    completedLessons: 14,
    duration: '۴۸ ساعت',
    rating: 4.98,
    instructor: 'مهندس رضا مهدوی (متخصص ارشد .NET)'
  },
  {
    id: 'course-1',
    title: 'جاوااسکریپت و فرانت‌اند مدرن (React & Next.js)',
    slug: 'javascript-mastery',
    category: 'web_dev',
    level: 'beginner',
    description: 'یادگیری اصولی جاوااسکریپت از صفر، ریکت، کامپوننت‌نویسی پیشرفته و ساخت برنامه‌های وب تعاملی در کنار پلتفرم سی‌شارپ.',
    coverImage: '/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg',
    totalLessons: 18,
    completedLessons: 8,
    duration: '۲۴ ساعت',
    rating: 4.9,
    instructor: 'دکتر امین راد'
  },
  {
    id: 'course-2',
    title: 'پایتون و هوش مصنوعی کاربردی (Python & AI)',
    slug: 'python-ai',
    category: 'ai_data',
    level: 'intermediate',
    description: 'آموزش پایتون، کتابخانه‌های هوش مصنوعی و اتصال مدل‌های هوشمند به بک‌اندهای سازمانی.',
    coverImage: '/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg',
    totalLessons: 24,
    completedLessons: 17,
    duration: '۳۲ ساعت',
    rating: 4.95,
    instructor: 'سارا ناصری'
  }
];

export const INITIAL_LESSONS: Lesson[] = [
  {
    id: 'les-cs-1',
    course_id: 'course-csharp',
    title: 'مبانی سی‌شارپ (C#) و آشنایی با CLR و .NET Runtime',
    duration: '۳۰ دقیقه',
    type: 'video',
    completed: true,
    content: 'در این درس تخصصی، معماری دات‌نت، کامپایل کد به Intermediate Language (IL) و اصول تعریف متغیرها و انواع داده‌ها در C# را می‌آموزید.',
    codeSnippet: 'using System;\\n\\nnamespace KodevraApp {\\n    class Program {\\n        static void Main(string[] args) {\\n            Console.WriteLine(\"سلام! به دوره تخصصی سی‌شارپ kodevra.ai خوش آمدید.\");\\n        }\\n    }\\n}'
  },
  {
    id: 'les-cs-2',
    course_id: 'course-csharp',
    title: 'برنامه‌نویسی شیءگرا (OOP) در سی‌شارپ: کلاس‌ها و ارث‌بری',
    duration: '۴۵ دقیقه',
    type: 'exercise',
    completed: true,
    content: 'شیءگرایی ستون فقرات سی‌شارپ است. در این جلسه مفهوم Inheritance، Polymorphism و Encapsulation را پیاده‌سازی می‌کنیم.',
    codeSnippet: 'public abstract class Course {\\n    public string Title { get; set; }\\n    public abstract void PrintInfo();\\n}\\n\\npublic class CSharpCourse : Course {\\n    public override void PrintInfo() {\\n        Console.WriteLine($\"دوره: {Title}\");\\n    }\\n}'
  },
  {
    id: 'les-cs-3',
    course_id: 'course-csharp',
    title: 'کار با LINQ و کوئری‌نویسی پیشرفته روی کلکسیون‌ها',
    duration: '۵۰ دقیقه',
    type: 'video',
    completed: false,
    content: 'LINQ قدرت فوق‌العاده‌ای به سی‌شارپ برای فیلتر، مرتب‌سازی و جستجوی داده‌ها می‌دهد. با متون Lambda Expressions آشنا شوید.',
    codeSnippet: 'using System.Collections.Generic;\\nusing System.Linq;\\n\\nvar scores = new List<int> { 85, 92, 78, 95, 60 };\\nvar topScores = scores.Where(s => s > 80).OrderByDescending(s => s).ToList();\\nforeach(var score in topScores) {\\n    Console.WriteLine(score);\\n}'
  },
  {
    id: 'les-cs-4',
    course_id: 'course-csharp',
    title: 'ساخت Web API با ASP.NET Core و Entity Framework',
    duration: '۶۰ دقیقه',
    type: 'exercise',
    completed: false,
    content: 'نحوه ساخت کنترلرها، اتصال به دیتابیس SQL Server با ORM محبوب Entity Framework Core و پیاده‌سازی متدهای CRUD.',
    codeSnippet: '[ApiController]\\n[Route(\"api/[controller]\")]\\npublic class StudentsController : ControllerBase {\\n    [HttpGet]\\n    public IActionResult GetStudents() {\\n        return Ok(new[] { \"علی\", \"سارا\", \"رضا\" });\\n    }\\n}'
  },
  {
    id: 'les-1',
    course_id: 'course-1',
    title: 'آشنایی با متغیرها و انواع داده‌ها در JS',
    duration: '۲۵ دقیقه',
    type: 'video',
    completed: true,
    content: 'در این درس یاد می‌گیرید چگونه متغیرها را با let، const و var تعریف کنید.',
    codeSnippet: 'const greeting = \"سلام kodevra.ai\";\\nconsole.log(greeting);'
  }
];

export const PERSONAS = INITIAL_PERSONAS;
export const COURSES = INITIAL_COURSES;
export const LESSONS = INITIAL_LESSONS;

export async function initializeDatabase() {
  return true;
}
