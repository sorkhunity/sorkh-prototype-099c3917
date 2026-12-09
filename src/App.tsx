import React, { useState, useEffect } from 'react';
import { PERSONAS, COURSES, LESSONS } from './data/mockData';
import { Navbar, Footer } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { CourseCatalog } from './components/CourseCatalog';
import { LessonPlayer } from './components/LessonPlayer';
import { PricingPage } from './components/PricingPage';
import { AdminDashboard } from './components/AdminDashboard';
import { AuthModal } from './components/AuthModal';
import { AssessmentModal } from './components/AssessmentModal';
import { PersonaId, Persona } from './types';

export default function App() {
  const [currentPersonaId, setCurrentPersonaId] = useState<PersonaId>('ali');
  const [activeTab, setActiveTab] = useState<string>('landing'); // landing, dashboard, catalog, lesson, pricing, admin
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
    setActiveTab('lesson');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPlan = (planName: string) => {
    alert(`شما با موفقیت اشتراک ${planName} را انتخاب کردید! به درگاه پرداخت هدایت می‌شوید.`);
    setActiveTab('dashboard');
  };

  const handleLoginClick = () => {
    setAuthModalOpen(true);
  };

  const handleAuthSuccess = (newUser: Persona) => {
    setCustomUser(newUser);
    localStorage.setItem('kodevra_custom_user', JSON.stringify(newUser));
    setIsLoggedIn(true);
    setAuthModalOpen(false);
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCustomUser(null);
    localStorage.removeItem('kodevra_custom_user');
    setActiveTab('landing');
  };

  return (
    <div className="min-h-dvh bg-[#1E1B4B] text-[#F3F4F6] font-sans selection:bg-[#6366F1] selection:text-white flex flex-col">
      {/* Top Navbar */}
      <Navbar
        currentPersona={currentPersona}
        onSwitchPersona={handlePersonaSwitch}
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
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
            onExploreCourses={() => setActiveTab('catalog')}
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
            onBack={() => setActiveTab('dashboard')}
          />
        )}

        {activeTab === 'pricing' && (
          <PricingPage
            onSelectPlan={handleSelectPlan}
          />
        )}

        {activeTab === 'admin' && (
          <AdminDashboard
            onBack={() => setActiveTab('dashboard')}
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
