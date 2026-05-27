import React, { useState } from 'react';

const LEVELS = [
  { key: 'emt', label: 'EMT', full: 'Emergency Medical Technician', color: '#16a34a' },
  { key: 'aemt', label: 'AEMT', full: 'Advanced EMT', color: '#d97706' },
  { key: 'emtp', label: 'EMT-P', full: 'Paramedic', color: '#dc2626' },
];

export default function LandingPage({ onSelectLevel, setView, profile, schoolAccess, onSchoolLogin }) {
  const [activeTab, setActiveTab] = useState('school');
  const [schoolId, setSchoolId] = useState('');
  const [studentId, setStudentId] = useState('');
  const [studentName, setStudentName] = useState('');
  const [program, setProgram] = useState('emt');
  const [practiceLevel, setPracticeLevel] = useState('emt');
  const [error, setError] = useState('');

  const handleSchoolSubmit = event => {
    event.preventDefault();
    const cleanedSchoolId = schoolId.trim().toUpperCase();
    const cleanedStudentId = studentId.trim().toUpperCase();

    if (!cleanedSchoolId || !cleanedStudentId) {
      setError('School ID and Student ID are required.');
      return;
    }

    onSchoolLogin({
      schoolId: cleanedSchoolId,
      studentId: cleanedStudentId,
      studentName: studentName.trim(),
      program,
      joinedAt: new Date().toISOString(),
    });
  };

  return (
    <main className="login-home">
      <section className="login-brand-panel">
        <span className="login-kicker">School + NREMT Companion</span>
        <h1>C.R.I.S.S.Y.</h1>
        <p>Clinical Reference Integrated Study System for You</p>

        <div className="login-status-list">
          <div>
            <strong>Student ePCR</strong>
            <span>Start shift, collect patient contacts, sync skills to checkoffs.</span>
          </div>
          <div>
            <strong>NREMT standards</strong>
            <span>Track EMT, AEMT, and Paramedic requirements by student.</span>
          </div>
          <div>
            <strong>Question bank</strong>
            <span>Practice by level when students are not in field mode.</span>
          </div>
        </div>
      </section>

      <section className="login-card">
        <div className="login-tabs" role="tablist" aria-label="Login options">
          <button className={activeTab === 'school' ? 'active' : ''} onClick={() => setActiveTab('school')} type="button">
            School Login
          </button>
          <button className={activeTab === 'practice' ? 'active' : ''} onClick={() => setActiveTab('practice')} type="button">
            Practice
          </button>
        </div>

        {activeTab === 'school' ? (
          <form className="login-form" onSubmit={handleSchoolSubmit}>
            <h2>Student Access</h2>
            <p>Use the School ID and Student ID from your instructor.</p>
            <label>
              School ID
              <input value={schoolId} onChange={event => setSchoolId(event.target.value)} placeholder="EMS-2026" />
            </label>
            <label>
              Student ID
              <input value={studentId} onChange={event => setStudentId(event.target.value)} placeholder="S1024" />
            </label>
            <label>
              Student name
              <input value={studentName} onChange={event => setStudentName(event.target.value)} placeholder="Optional" />
            </label>
            <label>
              Program
              <select value={program} onChange={event => setProgram(event.target.value)}>
                {LEVELS.map(level => <option key={level.key} value={level.key}>{level.label} - {level.full}</option>)}
              </select>
            </label>
            {error && <p className="school-login-error">{error}</p>}
            <button type="submit">Log In to School Companion</button>
            {schoolAccess && (
              <button type="button" className="login-secondary-action" onClick={() => setView('skills')}>
                Continue as {schoolAccess.studentId}
              </button>
            )}
            <button type="button" className="login-secondary-action" onClick={() => setView('admin')}>
              Admin Login
            </button>
          </form>
        ) : (
          <div className="login-form">
            <h2>Practice Mode</h2>
            <p>Jump into the web question bank without a school checkoff record.</p>
            <div className="practice-level-list">
              {LEVELS.map(level => (
                <button
                  key={level.key}
                  type="button"
                  className={practiceLevel === level.key ? 'active' : ''}
                  onClick={() => setPracticeLevel(level.key)}
                  style={practiceLevel === level.key ? { borderColor: level.color } : {}}
                >
                  <strong>{level.label}</strong>
                  <span>{level.full}</span>
                </button>
              ))}
            </div>
            <button type="button" onClick={() => onSelectLevel(practiceLevel)}>
              Start Practice
            </button>
            {!profile && (
              <button type="button" className="login-secondary-action" onClick={() => setView('assessment')}>
                Take Learning Style Assessment
              </button>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
