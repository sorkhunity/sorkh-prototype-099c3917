import React, { useState, useEffect } from 'react';
import { COURSES, LESSONS } from './data/mockData';
import { DEFAULT_USER } from './types';
import type { UserProfile } from './types';
import { Navbar, Footer } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { CourseCatalog } from './components/CourseCatalog';
import { LessonPlayer } from './components/LessonPlayer';
import { PricingPage } from './components/PricingPage';
import { AdminDashboard } from './components/AdminDashboard';
import { AuthModal } from './components/AuthModal';
import AiMentorPage from './components/AiMentorPage';
import { CodePlayground } from './components/CodePlayground';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>(() => {
    const hash = window.location.hash.replace('#', '');
    return ['landing', 'dashboard', 'catalog', 'lesson', 'pricing', 'admin', 'ai-mentor', 'playground'].includes(hash) ? hash : 'landing';
  });
  const [isAssessmentOpen, setIsAssessmentOpen] = useState<boolean>(false);
  const [selectedCourseId, setSelectedCourseId] = useState<string>('course-1');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [customUser, setCustomUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('kodevra_custom_user');
      return saved ? JSON.parse(saved) : DEFAULT_USER;
    } catch {
      return DEFAULT_USER;
    }
  });

  const currentPersona = customUser || DEFAULT_USER;
  const activeCourse = (COURSES && COURSES.find(c => c.id === selectedCourseId)) || COURSES?.[0] || {
    id: 'course-1',
    title: 'برنامه‌نویسی پیشرفته C#',
    category: 'csharp',
    level: 'intermediate',
    description: 'مسیر جامع تسلط بر زبان قدرتمند سی‌شارپ',
    coverImage: '/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg',
    totalLessons: 24,
    completedLessons: 10,
    duration: '۴۲ ساعت',
    instructor: 'مهندس رضایی'
  };

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['landing', 'dashboard', 'catalog', 'lesson', 'pricing', 'admin', 'ai-mentor', 'playground'].includes(hash)) {
        setActiveTab(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const changeTab = (tab: string) => {
    setActiveTab(tab);
    window.location.hash = tab === 'landing' ? '' : `#${tab}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (customUser) {
      setIsLoggedIn(true);
    }
  }, [customUser]);

  const handleStartLesson = (courseId: string) => {
    setSelectedCourseId(courseId);
    changeTab('lesson');
  };

  const handleSelectPlan = (planName: string) => {
    const pricingMsg = document.createElement('div');
    pricingMsg.className = 'fixed bottom-6 right-6 z-50 bg-[#6366F1] text-white px-6 py-3 rounded-xl shadow-2xl border border-white/20 flex items-center gap-3 animate-bounce';
    pricingMsg.innerHTML = `<span class="font-bold">اشتراک ${planName} انتخاب شد!</span> به درگاه پرداخت هدایت می‌شوید.`;
    document.body.appendChild(pricingMsg);
    setTimeout(() => pricingMsg.remove(), 4000);
    changeTab('dashboard');
  };

  const handleLoginClick = () => {
    setAuthModalOpen(true);
  };

  const handleAuthSuccess = (newUser: UserProfile) => {
    setCustomUser(newUser);
    localStorage.setItem('kodevra_custom_user', JSON.stringify(newUser));
    setIsLoggedIn(true);
    setAuthModalOpen(false);
    changeTab('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCustomUser(DEFAULT_USER);
    localStorage.removeItem('kodevra_custom_user');
    changeTab('landing');
  };

  return (
    <div className="min-h-dvh bg-[#1E1B4B] text-[#F3F4F6] font-sans selection:bg-[#6366F1] selection:text-white flex flex-col">
      {/* Top Navbar */}
      <Navbar
        currentPersona={currentPersona}
        onSwitchPersona={() => {}}
        activeTab={activeTab}
        onTabChange={(tab) => {
          changeTab(tab);
        }}
        onOpenAssessment={() => setIsAssessmentOpen(true)}
        isLoggedIn={isLoggedIn}
        onLoginClick={handleLoginClick}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {activeTab === 'landing' && (
          <LandingPage
            currentPersona={currentPersona}
            onStartAssessment={() => setIsAssessmentOpen(true)}
            onExploreCourses={() => changeTab('catalog')}
          />
        )}

        {activeTab === 'dashboard' && (
          <Dashboard
            user={customUser || DEFAULT_USER}
            currentPersona={currentPersona}
            courses={COURSES || []}
            onOpenCourse={handleStartLesson}
            onOpenAiChat={() => {
              const aiChatSection = document.getElementById('ai-chat-section');
              if (aiChatSection) {
                aiChatSection.scrollIntoView({ behavior: 'smooth' });
              } else {
                changeTab('dashboard');
              }
            }}
            onOpenAssessment={() => setIsAssessmentOpen(true)}
          />
        )}

        {activeTab === 'catalog' && (
          <CourseCatalog
            courses={COURSES}
            onStartLesson={handleStartLesson}
          />
        )}

        {activeTab === 'lesson' && (
          <LessonPlayer
            course={activeCourse}
            lessons={LESSONS}
            currentPersona={currentPersona}
            onBack={() => changeTab('dashboard')}
          />
        )}

        {activeTab === 'pricing' && (
          <PricingPage
            onSelectPlan={handleSelectPlan}
          />
        )}

        {activeTab === 'admin' && (
          <AdminDashboard
            onBack={() => changeTab('dashboard')}
          />
        )}

        {activeTab === 'ai-mentor' && (
          <AiMentorPage
            user={customUser || DEFAULT_USER}
            onBack={() => changeTab('dashboard')}
          />
        )}

        {activeTab === 'playground' && (
          <CodePlayground
            user={customUser || DEFAULT_USER}
            onBack={() => changeTab('dashboard')}
          />
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Auth Modal for custom user signup/login */}
      {authModalOpen && (
        <AuthModal
          isOpen={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          onLoginSuccess={handleAuthSuccess}
        />
      )}

      {/* Assessment Modal */}
      {isAssessmentOpen && (
        <AssessmentModal
          isOpen={isAssessmentOpen}
          onClose={() => setIsAssessmentOpen(false)}
          onComplete={(result) => {
            setIsAssessmentOpen(false);
            setActiveTab('dashboard');
          }}
        />
      )}
    </div>
  );
}
