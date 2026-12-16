import React, { useState, useEffect } from 'react';
import { COURSES, LESSONS } from './data/mockData';
import { PERSONAS } from './types';
import type { Persona, PersonaId } from './types';
import { Navbar, Footer } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { CourseCatalog } from './components/CourseCatalog';
import { LessonPlayer } from './components/LessonPlayer';
import { PricingPage } from './components/PricingPage';
import { AdminDashboard } from './components/AdminDashboard';
import { AuthModal } from './components/AuthModal';
import { AssessmentModal } from './components/AssessmentModal';

export default function App() {
  const [currentPersonaId, setCurrentPersonaId] = useState<PersonaId>('ali');
  const [activeTab, setActiveTab] = useState<string>(() => {
    const hash = window.location.hash.replace('#', '');
    return ['landing', 'dashboard', 'catalog', 'lesson', 'pricing', 'admin'].includes(hash) ? hash : 'landing';
  });
  const [isAssessmentOpen, setIsAssessmentOpen] = useState<boolean>(false);
  const [selectedCourseId, setSelectedCourseId] = useState<string>('course-1');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [customUser, setCustomUser] = useState<Persona | null>(() => {
    try {
      const saved = localStorage.getItem('kodevra_custom_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const basePersona = PERSONAS.find(p => p.id === currentPersonaId) || PERSONAS[0];
  const currentPersona = customUser || basePersona;
  const activeCourse = COURSES.find(c => c.id === selectedCourseId) || COURSES[0];

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['landing', 'dashboard', 'catalog', 'lesson', 'pricing', 'admin'].includes(hash)) {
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

  const handlePersonaSwitch = (id: PersonaId) => {
    setCustomUser(null);
    localStorage.removeItem('kodevra_custom_user');
    setCurrentPersonaId(id);
    const target = PERSONAS.find(p => p.id === id);
    if (target) {
      setSelectedCourseId(target.activeCourseId);
    }
  };

  const handleStartLesson = (courseId: string) => {
    setSelectedCourseId(courseId);
    changeTab('lesson');
  };

  const handleSelectPlan = (planName: string) => {
    // Replaced alert with state toast/confirmation modal or inline notification
    const pricingMsg = document.createElement('div');
    pricingMsg.className = 'fixed bottom-6 right-6 z-50 bg-[#6366F1] text-white px-6 py-3 rounded-xl shadow-2xl border border-white/20 flex items-center gap-3 animate-bounce';
    pricingMsg.innerHTML = `<span class=\"font-bold\">اشتراک ${planName} انتخاب شد!</span> به درگاه پرداخت هدایت می‌شوید.`;
    document.body.appendChild(pricingMsg);
    setTimeout(() => pricingMsg.remove(), 4000);
    changeTab('dashboard');
  };

  const handleLoginClick = () => {
    setAuthModalOpen(true);
  };

  const handleAuthSuccess = (newUser: Persona) => {
    setCustomUser(newUser);
    localStorage.setItem('kodevra_custom_user', JSON.stringify(newUser));
    setIsLoggedIn(true);
    setAuthModalOpen(false);
    changeTab('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCustomUser(null);
    localStorage.removeItem('kodevra_custom_user');
    changeTab('landing');
  };

  return (
    <div className="min-h-dvh bg-[#1E1B4B] text-[#F3F4F6] font-sans selection:bg-[#6366F1] selection:text-white flex flex-col">
      {/* Top Navbar */}
      <Navbar
        currentPersona={currentPersona}
        onSwitchPersona={handlePersonaSwitch}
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
            currentPersona={currentPersona}
            courses={COURSES}
            onStartLesson={handleStartLesson}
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
