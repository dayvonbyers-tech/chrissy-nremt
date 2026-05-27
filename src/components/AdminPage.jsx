import React, { useMemo, useState } from 'react';
import {
  buildStateApprovalReport,
  exportStudentRecord,
  listStudentRecords,
  mergeCompanionPayload,
} from '../services/studentDataStore';
import { getAllItems, SKILL_REQUIREMENTS } from './SkillsTracker';

const ADMIN_CODE = 'CRISSY-ADMIN';

const recordAccess = record => ({
  schoolId: record?.schoolId,
  studentId: record?.studentId,
  studentName: record?.studentName,
  program: record?.program,
});

export default function AdminPage() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminCode, setAdminCode] = useState('');
  const [adminError, setAdminError] = useState('');
  const [records, setRecords] = useState(() => listStudentRecords());
  const [selectedKey, setSelectedKey] = useState('');
  const [mergeText, setMergeText] = useState('');
  const [adminMessage, setAdminMessage] = useState('');

  const selected = records.find(item => item.key === selectedKey)?.record || records[0]?.record || null;
  const selectedAccess = recordAccess(selected);
  const requirementItems = selected ? getAllItems(SKILL_REQUIREMENTS[selected.program] || SKILL_REQUIREMENTS.emt) : [];
  const report = useMemo(() => (
    selected ? buildStateApprovalReport(selected, requirementItems) : null
  ), [selected, requirementItems]);

  const refreshRecords = () => setRecords(listStudentRecords());

  const handleAdminLogin = event => {
    event.preventDefault();
    if (adminCode.trim().toUpperCase() !== ADMIN_CODE) {
      setAdminError('Invalid admin code.');
      return;
    }
    setIsAdmin(true);
    setAdminError('');
    refreshRecords();
  };

  const handleMerge = () => {
    if (!selected) return;
    try {
      mergeCompanionPayload(selectedAccess, mergeText);
      setMergeText('');
      setAdminMessage('Companion data merged into selected student.');
      refreshRecords();
    } catch {
      setAdminMessage('Merge failed. Check the JSON export.');
    }
  };

  const showExport = () => {
    if (!selected) return;
    setMergeText(exportStudentRecord(selectedAccess));
    setAdminMessage('Selected student export loaded.');
  };

  if (!isAdmin) {
    return (
      <main className="admin-page">
        <section className="admin-login-card">
          <span className="login-kicker">Admin Tools</span>
          <h1>School Admin Login</h1>
          <p>Admin tools are for program staff preparing student checkoff records for state testing approval.</p>
          <form className="login-form" onSubmit={handleAdminLogin}>
            <label>
              Admin code
              <input value={adminCode} onChange={event => setAdminCode(event.target.value)} placeholder="CRISSY-ADMIN" />
            </label>
            {adminError && <p className="school-login-error">{adminError}</p>}
            <button type="submit">Enter Admin</button>
          </form>
        </section>
      </main>
    );
  }

  return (
    <main className="admin-page">
      <header className="admin-header">
        <span className="login-kicker">Admin Tools</span>
        <h1>State Approval Prep</h1>
        <p>Pull student checkoff records, merge companion data, and format completion status for testing approval review.</p>
      </header>

      <section className="admin-grid">
        <aside className="admin-panel">
          <h2>Student Records</h2>
          {records.length === 0 ? (
            <p>No student records found on this device yet.</p>
          ) : (
            <div className="admin-record-list">
              {records.map(({ key, record }) => (
                <button
                  key={key}
                  type="button"
                  className={selected?.studentId === record.studentId ? 'active' : ''}
                  onClick={() => setSelectedKey(key)}
                >
                  <strong>{record.studentId}</strong>
                  <span>{record.studentName || 'Unnamed'} | {record.schoolId} | {record.program?.toUpperCase()}</span>
                </button>
              ))}
            </div>
          )}
        </aside>

        <section className="admin-panel">
          <h2>Companion Data Merge</h2>
          <p>Paste a companion app export here. This is admin-only because it changes the student record.</p>
          <textarea
            value={mergeText}
            onChange={event => setMergeText(event.target.value)}
            placeholder="Paste companion ePCR/checkoff JSON export."
          />
          <div className="data-sync-actions">
            <button type="button" onClick={handleMerge} disabled={!selected}>Merge Into Student</button>
            <button type="button" onClick={showExport} disabled={!selected}>Show Student Export</button>
            {adminMessage && <span>{adminMessage}</span>}
          </div>
        </section>
      </section>

      {report && (
        <section className="admin-panel admin-report">
          <div className="admin-report-head">
            <div>
              <h2>State Testing Approval Report</h2>
              <p>{report.studentName || 'Unnamed student'} | {report.studentId} | {report.schoolId} | {report.program?.toUpperCase()}</p>
            </div>
            <span className={report.readyForReview ? 'ready' : 'not-ready'}>
              {report.readyForReview ? 'Ready for Review' : 'Incomplete'}
            </span>
          </div>
          <div className="admin-report-table">
            <div className="admin-report-row header">
              <span>Requirement</span>
              <span>Completed</span>
              <span>Attempts</span>
              <span>Status</span>
            </div>
            {report.rows.map(row => (
              <div className="admin-report-row" key={row.id}>
                <span>{row.requirement}</span>
                <span>{row.completed} / {row.required}</span>
                <span>{row.attempts}</span>
                <span>{row.status}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
