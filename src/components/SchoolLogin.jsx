import React, { useState } from 'react';

export default function SchoolLogin({ onSchoolLogin }) {
  const [schoolId, setSchoolId] = useState('');
  const [studentId, setStudentId] = useState('');
  const [studentName, setStudentName] = useState('');
  const [program, setProgram] = useState('emt');
  const [error, setError] = useState('');

  const handleSubmit = event => {
    event.preventDefault();
    const cleanedSchoolId = schoolId.trim().toUpperCase();
    const cleanedStudentId = studentId.trim().toUpperCase();

    if (!cleanedSchoolId) {
      setError('Enter the School ID your instructor gave you.');
      return;
    }
    if (!cleanedStudentId) {
      setError('Enter your Student ID so checkoffs can be stored under your record.');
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
    <main className="school-login-page">
      <section className="school-login-panel">
        <div className="school-login-copy">
          <span className="skills-kicker">School Access</span>
          <h1>Student Companion Login</h1>
          <p>
            Enter your School ID to unlock skills checkoffs, third-ride logs, and program tracking tools for your EMS class.
          </p>
          <div className="school-login-notes">
            <div>
              <strong>Skills</strong>
              <span>Track lab signoffs and competency counts.</span>
            </div>
            <div>
              <strong>Third rides</strong>
              <span>Log field shifts, contacts, preceptors, and linked skills.</span>
            </div>
            <div>
              <strong>School ready</strong>
              <span>Built for future roster and instructor approval workflows.</span>
            </div>
          </div>
        </div>

        <form className="school-login-form" onSubmit={handleSubmit}>
          <label>
            School ID
            <input
              value={schoolId}
              onChange={event => setSchoolId(event.target.value)}
              placeholder="Example: EMS-2026"
              autoComplete="organization"
            />
          </label>

          <label>
            Student ID
            <input
              value={studentId}
              onChange={event => setStudentId(event.target.value)}
              placeholder="Example: S1024"
              autoComplete="username"
            />
          </label>

          <label>
            Student name
            <input
              value={studentName}
              onChange={event => setStudentName(event.target.value)}
              placeholder="Optional"
              autoComplete="name"
            />
          </label>

          <label>
            Program
            <select value={program} onChange={event => setProgram(event.target.value)}>
              <option value="emt">EMT</option>
              <option value="aemt">AEMT</option>
              <option value="emtp">Paramedic</option>
            </select>
          </label>

          {error && <p className="school-login-error">{error}</p>}

          <button type="submit" className="school-login-submit">
            Enter School Companion
          </button>
          <p className="school-login-disclaimer">
            Prototype access is stored on this device. Official school verification needs a backend roster later.
          </p>
        </form>
      </section>
    </main>
  );
}
