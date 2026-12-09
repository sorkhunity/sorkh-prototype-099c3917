import React, { useState, useEffect } from 'react';
import { PERSONAS, COURSES, LESSONS } from './data/mockData';
import { Navbar, Footer } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { CourseCatalog } from './components/CourseCatalog';
import { LessonPlayer } from './components/LessonPlayer';
import { PricingPage } from './components/PricingPage';
import { AssessmentModal } from './components/AssessmentModal';
import { PersonaId } from './types';

export default function App() {
  const [currentPersonaId, setCurrentPersonaId] = useState<PersonaId>('ali');
  const [activeTab, setActiveTab] = useState<string>('landing'); // landing, dashboard, catalog, lesson, pricing
  const [isAssessmentOpen, setIsAssessmentOpen] = useState<boolean>(false);
  const [selectedCourseId, setSelectedCourseId] = useState<string>('course-1');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);

  const currentPersona = PERSONAS.find(p => p.id === currentPersonaId) || PERSONAS[0];
  const activeCourse = COURSES.find(c => c.id === selectedCourseId) || COURSES[0];

  const handlePersonaSwitch = (id: PersonaId) => {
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
    setIsLoggedIn(true);
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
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
      </main>

      {/* Assessment Modal */}
      {isAssessmentOpen && (
        <AssessmentModal
          currentPersona={currentPersona}
          isOpen={isAssessmentOpen}
          onClose={() => setIsAssessmentOpen(false)}
          onComplete={() => {
            setIsAssessmentOpen(false);
            setActiveTab('dashboard');
          }}
        />
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}
