import React from 'react';

export default function NavBar({ view, setView, level, levels, profile, schoolAccess, onHome }) {
  const lvlMeta = level ? levels[level] : null;

  const navItems = [
    { key: 'study',      label: 'Questions' },
    { key: 'skills',     label: 'Skills' },
    { key: 'progress',   label: 'Progress'  },
    { key: 'school',     label: 'School' },
    { key: 'pricing',    label: 'Pricing' },
    { key: 'admin',      label: 'Admin' },
    { key: 'assessment', label: 'Assessment' },
    { key: 'guide',      label: 'Study Guide' },
  ];

  return (
    <nav className="crissy-nav">
      <button className="nav-logo-btn" onClick={onHome}>
        C.R.I.S.S.Y.
      </button>

      <div className="nav-links">
        {navItems.map(item => (
          <button
            key={item.key}
            className={`nav-link ${view === item.key ? 'active' : ''}`}
            onClick={() => setView(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="nav-right">
        {profile && (
          <span className="nav-profile-badge" title={profile.type}>
            {profile.icon} {profile.shortLabel}
          </span>
        )}
        {schoolAccess && (
          <span className="nav-profile-badge" title="School access">
            {schoolAccess.schoolId}
          </span>
        )}
        {lvlMeta && (
          <span className="nav-level-badge" style={{ backgroundColor: lvlMeta.color }}>
            {lvlMeta.label}
          </span>
        )}
      </div>
    </nav>
  );
}
