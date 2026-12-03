import React, { useState, useEffect } from 'react';
import { Play, CheckCircle2, Lock, Send, Sparkles, Code, BookOpen, ArrowRight, MessageSquare, Bot, User, RefreshCw, AlertCircle } from 'lucide-react';
import { Course, Lesson, AiChatMessage, Persona } from '../types';
import { ai, db } from '../lib/db';

interface LessonPlayerProps {
  course: Course;
  lessons: Lesson[];
  currentPersona: Persona;
  onBack: () => void;
}

export const LessonPlayer: React.FC<LessonPlayerProps> = ({ course = {}, lessons = [], currentPersona = {}, onBack }) => {
  const [activeLessonId, setActiveLessonId] = useState<string>(lessons[0]?.id || '');
  const [activeTab, setActiveTab] = useState<'content' | 'aiCoach' | 'codeReview'>('content');
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(
    lessons.filter(l => l.completed).map(l => l.id)
  );

  // AI Chat State
  const [chatMessages, setChatMessages] = useState<AiChatMessage[]>([
    {
      role: 'assistant',
      content: `سلام ${currentPersona.name}! من مربی هوشمند kodevra هستم. در این درس هر جا با باگ، خطای کامپایل یا ابهام روبرو شدی، کد یا سوالت رو اینجا بپرس تا برات به فارسی تحلیل کنم.`
    }
  ]);
  const [inputPrompt, setInputPrompt] = useState('');
  const [loadingAi, setLoadingAi] = useState(false);

  // Code Review State
  const [codeSnippet, setCodeSnippet] = useState(
    `// نمونه کد شما برای این جلسه\nfunction calculateProgress(completed, total) {\n  return (completed / total) * 100;\n}\n\nconsole.log(calculateProgress(3, 10));`
  );
  const [reviewResult, setReviewResult] = useState<string | null>(null);
  const [loadingReview, setLoadingReview] = useState(false);

  const activeLesson = lessons.find(l => l.id === activeLessonId) || lessons[0];

  const handleToggleComplete = (lessonId: string) => {
    if (completedLessonIds.includes(lessonId)) {
      setCompletedLessonIds(completedLessonIds.filter(id => id !== lessonId));
    } else {
      setCompletedLessonIds([...completedLessonIds, lessonId]);
    }
  };

  const handleSendAiChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputPrompt.trim() || loadingAi) return;

    const userMsg: AiChatMessage = { role: 'user', content: inputPrompt };
    setChatMessages(prev => [...prev, userMsg]);
    const promptToSend = inputPrompt;
    setInputPrompt('');
    setLoadingAi(true);

    try {
      const response = await ai.generate(
        `شما مربی هوشمند برنامه‌نویسی در پلتفرم kodevra.ai هستید. کاربر ما ${currentPersona.name} (${currentPersona.goal}) است. در رابطه با درس «${activeLesson.title}» این سوال را پرسیده است: "${promptToSend}". پاسخ کوتاه، سازنده و روان به زبان فارسی بدهید.`
      );
      setChatMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (err) {
      setChatMessages(prev => [...prev, { role: 'assistant', content: 'متأسفانه در دریافت پاسخ از هوش مصنوعی خطایی رخ داد. لطفاً دوباره تلاش کنید.' }]);
    } finally {
      setLoadingAi(false);
    }
  };

  const handleRunCodeReview = async () => {
    if (loadingReview) return;
    setLoadingReview(true);
    setReviewResult(null);

    try {
      const res = await ai.generate(
        `لطفاً این قطعه کد را به عنوان یک ارشد برنامه‌نویسی بررسی کنید، باگ‌های احتمالی یا نکات بهینه‌سازی را به زبان فارسی و صمیمانه بیان کنید:\n\n${codeSnippet}`
      );
      setReviewResult(res);
    } catch (err) {
      setReviewResult('خطا در تحلیل کد توسط هوش مصنوعی.');
    } finally {
      setLoadingReview(false);
    }
  };

  const progressPercent = Math.round((completedLessonIds.length / lessons.length) * 100);

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      
      {/* Top Navigation bar in player */}
      <div className="bg-[#1E1B4B] border border-[#6366F1]/30 p-4 rounded-2xl flex items-center justify-between shadow-lg">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-950 hover:bg-indigo-900 border border-[#6366F1]/40 text-indigo-200 text-xs font-bold transition"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به داشبورد</span>
        </button>

        <div className="text-center">
          <span className="text-xs text-indigo-300 block">دوره فعال</span>
          <h2 className="text-base font-black text-white">{course.title}</h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-left hidden md:block">
            <span className="text-xs text-indigo-300 block">پیشرفت دوره</span>
            <span className="text-xs font-bold text-white">{progressPercent}٪ تکمیل شده</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#6366F1]/20 border border-[#6366F1] flex items-center justify-center font-bold text-[#6366F1]">
            {progressPercent}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Sidebar: Course Outline */}
        <div className="lg:col-span-4 bg-[#1E1B4B] border border-[#6366F1]/30 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#6366F1]/20">
            <h3 className="font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#6366F1]" />
              <span>سرفصل‌های آموزشی</span>
            </h3>
            <span className="text-xs text-indigo-300">{lessons.length} درس</span>
          </div>

          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {lessons.map((lesson, idx) => {
              const isActive = lesson.id === activeLessonId;
              const isCompleted = completedLessonIds.includes(lesson.id);

              return (
                <div
                  key={lesson.id}
                  onClick={() => setActiveLessonId(lesson.id)}
                  className={`p-3.5 rounded-2xl cursor-pointer transition flex items-center justify-between border ${
                    isActive
                      ? 'bg-[#6366F1] text-white border-[#6366F1] shadow-lg shadow-[#6366F1]/30'
                      : 'bg-indigo-950/60 hover:bg-indigo-900/80 text-indigo-200 border-[#6366F1]/20'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleComplete(lesson.id);
                      }}
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition ${
                        isCompleted 
                          ? 'bg-emerald-500 text-white' 
                          : isActive ? 'bg-white/20 text-white' : 'bg-indigo-900 text-indigo-400'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                    <div>
                      <span className="text-xs opacity-80 block">درس {idx + 1} • {lesson.duration}</span>
                      <h4 className="text-sm font-bold leading-tight">{lesson.title}</h4>
                    </div>
                  </div>

                  <Play className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-indigo-400'}`} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Main Workspace */}
        <div className="lg:col-span-8 bg-[#1E1B4B] border border-[#6366F1]/30 rounded-3xl p-6 shadow-xl space-y-6">
          
          {/* Tab switchers */}
          <div className="flex items-center gap-2 border-b border-[#6366F1]/20 pb-4">
            <button
              onClick={() => setActiveTab('content')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                activeTab === 'content'
                  ? 'bg-[#6366F1] text-white shadow-md shadow-[#6366F1]/40'
                  : 'bg-indigo-950 text-indigo-300 hover:bg-indigo-900'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>محتوای درس</span>
            </button>

            <button
              onClick={() => setActiveTab('aiCoach')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                activeTab === 'aiCoach'
                  ? 'bg-[#6366F1] text-white shadow-md shadow-[#6366F1]/40'
                  : 'bg-indigo-950 text-indigo-300 hover:bg-indigo-900'
              }`}
            >
              <Bot className="w-4 h-4" />
              <span>دستیار هوش مصنوعی (رفع باگ)</span>
            </button>

            <button
              onClick={() => setActiveTab('codeReview')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                activeTab === 'codeReview'
                  ? 'bg-[#6366F1] text-white shadow-md shadow-[#6366F1]/40'
                  : 'bg-indigo-950 text-indigo-300 hover:bg-indigo-900'
              }`}
            >
              <Code className="w-4 h-4" />
              <span>ابزار کدریویو هوشمند</span>
            </button>
          </div>

          {/* TAB 1: Content */}
          {activeTab === 'content' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-indigo-300">جلسه آموزشی</span>
                  <h2 className="text-2xl font-black text-white">{activeLesson.title}</h2>
                </div>
                <button
                  onClick={() => handleToggleComplete(activeLesson.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                    completedLessonIds.includes(activeLesson.id)
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500'
                      : 'bg-[#6366F1] text-white shadow-md'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{completedLessonIds.includes(activeLesson.id) ? 'تکمیل شده' : 'علامت به عنوان تکمیل'}</span>
                </button>
              </div>

              {/* Simulated Video Player */}
              <div className="relative aspect-video rounded-2xl bg-indigo-950 border border-[#6366F1]/40 overflow-hidden flex items-center justify-center group shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-950 via-indigo-950/40 to-transparent z-10" />
                <div className="relative z-20 text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-[#6366F1] flex items-center justify-center mx-auto shadow-xl shadow-[#6366F1]/50 group-hover:scale-110 transition cursor-pointer">
                    <Play className="w-8 h-8 fill-white text-white translate-x-0.5" />
                  </div>
                  <span className="text-xs font-bold text-white block">پخش ویدیوی آموزشی (مدت: {activeLesson.duration})</span>
                </div>
              </div>

              {/* Lesson Text Content */}
              <div className="space-y-4 text-indigo-100 text-sm leading-relaxed bg-indigo-950/70 border border-[#6366F1]/30 p-6 rounded-2xl">
                <h4 className="font-bold text-base text-white">توضیحات و نکات کلیدی:</h4>
                <p>{activeLesson.content}</p>

                {activeLesson.codeSnippet && (
                  <div className="mt-4 pt-4 border-t border-[#6366F1]/20">
                    <span className="text-xs font-bold text-indigo-300 block mb-2">نمونه کد تمرینی:</span>
                    <pre className="bg-[#1E1B4B] p-4 rounded-xl border border-[#6366F1]/40 font-mono text-xs text-indigo-200 overflow-x-auto" dir="ltr">
                      {activeLesson.codeSnippet}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: AI Chat Coach */}
          {activeTab === 'aiCoach' && (
            <div className="space-y-4 animate-fade-in flex flex-col h-[500px]">
              <div className="flex items-center gap-3 pb-3 border-b border-[#6366F1]/20">
                <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">چت‌بات مربی هوشمند kodevra.ai</h4>
                  <p className="text-xs text-indigo-300">پرسش و پاسخ رفع خطا به زبان فارسی (مناسب برای رفع باگ‌های نیمه‌شب سارا)</p>
                </div>
              </div>

              {/* Chat Messages Box */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                {chatMessages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      msg.role === 'user' ? 'bg-[#6366F1] text-white' : 'bg-indigo-950 border border-[#6366F1]/40 text-indigo-200'
                    }`}>
                      {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>

                    <div className={`max-w-[80%] p-4 rounded-2xl text-xs leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#6366F1] text-white rounded-tl-none'
                        : 'bg-indigo-950/90 border border-[#6366F1]/30 text-indigo-100 rounded-tr-none'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                ))}

                {loadingAi && (
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-indigo-950 border border-[#6366F1]/40 flex items-center justify-center text-indigo-300 animate-spin">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div className="bg-indigo-950/90 border border-[#6366F1]/30 p-3 rounded-2xl text-xs text-indigo-300">
                      هوش مصنوعی در حال بررسی سوال و نگارش پاسخ است...
                    </div>
                  </div>
                )}
              </div>

              {/* Input Form */}
              <form onSubmit={handleSendAiChat} className="flex gap-2 pt-2 border-t border-[#6366F1]/20">
                <input
                  type="text"
                  placeholder="خطای خود را بنویسید یا سوال بپرسید..."
                  value={inputPrompt}
                  onChange={(e) => setInputPrompt(e.target.value)}
                  className="flex-1 bg-indigo-950 border border-[#6366F1]/40 rounded-xl px-4 py-3 text-xs text-white placeholder-indigo-300 focus:outline-none focus:border-[#6366F1]"
                />
                <button
                  type="submit"
                  disabled={loadingAi || !inputPrompt.trim()}
                  className="px-5 py-3 rounded-xl bg-[#6366F1] hover:bg-indigo-600 disabled:opacity-50 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-[#6366F1]/30 transition"
                >
                  <span>ارسال</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          )}

          {/* TAB 3: Code Review */}
          {activeTab === 'codeReview' && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center justify-between pb-3 border-b border-[#6366F1]/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#6366F1] flex items-center justify-center">
                    <Code className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">ابزار کدریویو هوشمند</h4>
                    <p className="text-xs text-indigo-300">کد خود را قرار دهید تا هوش مصنوعی آن را تحلیل و عیب‌یابی کند</p>
                  </div>
                </div>

                <button
                  onClick={handleRunCodeReview}
                  disabled={loadingReview}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#6366F1] to-indigo-600 hover:from-indigo-600 text-white font-bold text-xs shadow-lg shadow-[#6366F1]/40 transition flex items-center gap-2"
                >
                  {loadingReview ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  <span>تحلیل و ریویو کد</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-indigo-300 block">ویرایشگر کد شما:</span>
                  <textarea
                    rows={10}
                    value={codeSnippet}
                    onChange={(e) => setCodeSnippet(e.target.value)}
                    className="w-full bg-indigo-950 border border-[#6366F1]/40 rounded-2xl p-4 font-mono text-xs text-indigo-100 focus:outline-none focus:border-[#6366F1]"
                    dir="ltr"
                  />
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold text-indigo-300 block">نتیجه و پیشنهاد هوش مصنوعی:</span>
                  <div className="w-full h-[220px] bg-indigo-950/90 border border-[#6366F1]/40 rounded-2xl p-4 overflow-y-auto text-xs text-indigo-100 leading-relaxed">
                    {loadingReview ? (
                      <div className="h-full flex flex-col items-center justify-center space-y-2 text-indigo-300">
                        <RefreshCw className="w-6 h-6 animate-spin text-[#6366F1]" />
                        <span>در حال بررسی ساختار و باگ‌های کد...</span>
                      </div>
                    ) : reviewResult ? (
                      <div className="space-y-2 whitespace-pre-wrap">{reviewResult}</div>
                    ) : (
                      <div className="h-full flex items-center justify-center text-indigo-400 text-center">
                        روی دکمه «تحلیل و ریویو کد» کلیک کنید تا بازخورد دریافت کنید.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
