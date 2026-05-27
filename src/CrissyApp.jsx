import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import NavBar from './components/NavBar';
import NREMTQuestionBank from './NREMTQuestionBank';
import Assessment from './components/Assessment';
import StudyGuide from './components/StudyGuide';
import ProgressReport from './components/ProgressReport';
import SkillsTracker from './components/SkillsTracker';
import SchoolLogin from './components/SchoolLogin';
import PricingPage from './components/PricingPage';
import AdminPage from './components/AdminPage';
import './CrissyApp.css';

const LEVELS = {
  emt:  { label: 'EMT',    full: 'Emergency Medical Technician',          color: '#16a34a', tier: 1 },
  aemt: { label: 'AEMT',   full: 'Advanced Emergency Medical Technician', color: '#d97706', tier: 2 },
  emtp: { label: 'EMT-P',  full: 'Paramedic',                             color: '#dc2626', tier: 3 },
};

const defaultProgress = () => ({
  emt:  { answered: 0, correct: 0, sessions: 0, byTopic: {} },
  aemt: { answered: 0, correct: 0, sessions: 0, byTopic: {} },
  emtp: { answered: 0, correct: 0, sessions: 0, byTopic: {} },
});

export default function CrissyApp() {
  const [view, setView]           = useState('landing');  // landing | study | skills | school | pricing | admin | assessment | guide | progress
  const [level, setLevel]         = useState(null);       // 'emt' | 'aemt' | 'emtp'
  const [profile, setProfile]     = useState(() => {
    try { return JSON.parse(localStorage.getItem('crissy_profile')) || null; } catch { return null; }
  });
  const [schoolAccess, setSchoolAccess] = useState(() => {
    try { return JSON.parse(localStorage.getItem('crissy_school_access')) || null; } catch { return null; }
  });
  const [progress, setProgress]   = useState(() => {
    try { return JSON.parse(localStorage.getItem('crissy_progress')) || defaultProgress(); } catch { return defaultProgress(); }
  });

  useEffect(() => {
    localStorage.setItem('crissy_progress', JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    if (profile) localStorage.setItem('crissy_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    if (schoolAccess) localStorage.setItem('crissy_school_access', JSON.stringify(schoolAccess));
  }, [schoolAccess]);

  const handleSelectLevel = (lvl) => {
    setLevel(lvl);
    setView('study');
  };

  const handleProgressUpdate = (lvl, topic, wasCorrect) => {
    setProgress(prev => {
      const updated = { ...prev };
      const lvlData = { ...updated[lvl] };
      lvlData.answered = (lvlData.answered || 0) + 1;
      lvlData.correct  = (lvlData.correct  || 0) + (wasCorrect ? 1 : 0);
      const byTopic = { ...lvlData.byTopic };
      if (!byTopic[topic]) byTopic[topic] = { answered: 0, correct: 0 };
      byTopic[topic] = {
        answered: byTopic[topic].answered + 1,
        correct:  byTopic[topic].correct  + (wasCorrect ? 1 : 0),
      };
      lvlData.byTopic = byTopic;
      updated[lvl] = lvlData;
      return updated;
    });
  };

  const handleAssessmentComplete = (result) => {
    setProfile(result);
    setView('guide');
  };

  const handleResetProgress = (lvl) => {
    setProgress(prev => {
      const updated = { ...prev };
      updated[lvl] = { answered: 0, correct: 0, sessions: 0, byTopic: {} };
      return updated;
    });
  };

  const handleSchoolLogin = (access) => {
    setSchoolAccess(access);
    setLevel(access.program);
    setView('skills');
  };

  const handleSetView = (nextView) => {
    if (nextView === 'skills' && !schoolAccess) {
      setView('school');
      return;
    }
    if (nextView === 'study' && !level) {
      setLevel(schoolAccess?.program || 'emt');
    }
    setView(nextView);
  };

  return (
    <div className="crissy-app">
      {view !== 'landing' && (
        <NavBar
          view={view}
          setView={handleSetView}
          level={level}
          levels={LEVELS}
          profile={profile}
          schoolAccess={schoolAccess}
          onHome={() => setView('landing')}
        />
      )}

      {view === 'landing' && (
        <LandingPage
          levels={LEVELS}
          onSelectLevel={handleSelectLevel}
          setView={handleSetView}
          profile={profile}
          schoolAccess={schoolAccess}
          onSchoolLogin={handleSchoolLogin}
        />
      )}

      {view === 'study' && level && (
        <NREMTQuestionBank
          level={level}
          levelMeta={LEVELS[level]}
          onProgressUpdate={handleProgressUpdate}
        />
      )}

      {view === 'assessment' && (
        <Assessment onComplete={handleAssessmentComplete} setView={setView} />
      )}

      {view === 'guide' && (
        <StudyGuide profile={profile} setView={handleSetView} />
      )}

      {view === 'school' && (
        <SchoolLogin onSchoolLogin={handleSchoolLogin} />
      )}

      {view === 'pricing' && (
        <PricingPage setView={handleSetView} />
      )}

      {view === 'admin' && (
        <AdminPage />
      )}

      {view === 'skills' && schoolAccess && (
        <SkillsTracker level={level} levels={LEVELS} schoolAccess={schoolAccess} />
      )}

      {view === 'progress' && (
        <ProgressReport
          progress={progress}
          level={level}
          levels={LEVELS}
          onReset={handleResetProgress}
          setView={handleSetView}
          onLevelChange={setLevel}
        />
      )}
    </div>
  );
}
