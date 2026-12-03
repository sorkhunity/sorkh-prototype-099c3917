import React, { useState } from 'react';
import { Search, Star, Clock, BookOpen, Play, CheckCircle2, Filter } from 'lucide-react';
import { Course } from '../types';

interface CourseCatalogProps {
  courses: Course[];
  onStartLesson: (courseId: string) => void;
}

export const CourseCatalog: React.FC<CourseCatalogProps> = ({ courses = [], onStartLesson }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('همه');
  const [selectedLevel, setSelectedLevel] = useState('همه');

  const categories = ['همه', 'فرانت‌اند', 'هوش مصنوعی', 'بک‌اند و فریم‌ورک‌ها'];
  const levels = ['همه', 'مبتدی', 'متوسط', 'پیشرفته'];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'همه' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'همه' || course.level === selectedLevel;
    return matchesSearch && matchesCat && matchesLevel;
  });

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#6366F1]/30 via-[#1E1B4B] to-indigo-950 border border-[#6366F1]/40 rounded-3xl p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-right">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#6366F1]/30 text-indigo-200 border border-[#6366F1]/50">
            کاتالوگ تخصصی kodevra.ai
          </span>
          <h1 className="text-3xl font-extrabold text-white">مسیرهای یادگیری استاندارد بازار کار</h1>
          <p className="text-sm text-indigo-200 max-w-xl">
            دوره‌های تخصصی همراه با نقشه راه هوشمند، پروژه‌های واقعی و دستیار رفع خطای شخصی در ۲۴ ساعت شبانه‌روز.
          </p>
        </div>
        
        <div className="w-full md:w-auto relative min-w-[280px]">
          <Search className="absolute right-4 top-3.5 w-5 h-5 text-indigo-300" />
          <input 
            type="text" 
            placeholder="جستجوی دوره، تکنولوژی یا مهارت..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-indigo-950/90 border border-[#6366F1]/40 rounded-2xl py-3 pr-12 pl-4 text-sm text-white placeholder-indigo-300 focus:outline-none focus:border-[#6366F1] shadow-inner"
          />
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#1E1B4B] border border-[#6366F1]/30 p-4 rounded-2xl shadow-lg">
        
        {/* Categories */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          <span className="text-xs text-indigo-300 font-bold shrink-0 ml-2">دسته‌بندی:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                selectedCategory === cat 
                  ? 'bg-[#6366F1] text-white shadow-md shadow-[#6366F1]/40' 
                  : 'bg-indigo-950/60 text-indigo-200 hover:bg-indigo-900 border border-[#6366F1]/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Levels */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
          <span className="text-xs text-indigo-300 font-bold shrink-0 ml-2">سطح:</span>
          {levels.map((lvl) => (
            <button
              key={lvl}
              onClick={() => setSelectedLevel(lvl)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                selectedLevel === lvl 
                  ? 'bg-[#6366F1] text-white shadow-md shadow-[#6366F1]/40' 
                  : 'bg-indigo-950/60 text-indigo-200 hover:bg-indigo-900 border border-[#6366F1]/20'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div 
            key={course.id}
            className="bg-[#1E1B4B] border border-[#6366F1]/30 hover:border-[#6366F1] rounded-3xl overflow-hidden shadow-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 flex flex-col justify-between group"
          >
            <div>
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={course.coverImage} 
                  alt={course.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B4B] via-transparent to-transparent" />
                <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold bg-[#6366F1] text-white shadow-md">
                  {course.level}
                </span>
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold bg-indigo-950/80 text-indigo-200 border border-[#6366F1]/40">
                  {course.category}
                </span>
              </div>

              <div className="p-6 space-y-4">
                <h3 className="text-xl font-black text-white group-hover:text-indigo-300 transition">
                  {course.title}
                </h3>
                <p className="text-sm text-indigo-200 line-clamp-2 leading-relaxed">
                  {course.description}
                </p>

                <div className="flex items-center justify-between text-xs text-indigo-300 pt-2 border-t border-[#6366F1]/20">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-[#6366F1]" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1 text-amber-400 font-bold">
                    <Star className="w-4 h-4 fill-amber-400" />
                    {course.rating}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 pt-0 flex items-center justify-between gap-4">
              <span className="text-xs text-indigo-300">مدرس: {course.instructor}</span>
              <button 
                onClick={() => onStartLesson?.(course.id)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#6366F1] to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-bold text-xs shadow-lg shadow-[#6366F1]/40 transition flex items-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>شروع یادگیری</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-16 bg-[#1E1B4B] border border-[#6366F1]/30 rounded-3xl space-y-4">
          <BookOpen className="w-12 h-12 text-[#6366F1] mx-auto opacity-60" />
          <h3 className="text-lg font-bold text-white">دوره‌ای با این مشخصات یافت نشد</h3>
          <p className="text-sm text-indigo-300">لطفاً فیلترها یا عبارت جستجو را تغییر دهید.</p>
        </div>
      )}

    </div>
  );
};
