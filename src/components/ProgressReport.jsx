import React, { useState } from 'react';

function pct(correct, answered) {
  if (!answered) return 0;
  return Math.round((correct / answered) * 100);
}

function scoreColor(p) {
  if (p >= 80) return '#16a34a';
  if (p >= 65) return '#d97706';
  return '#dc2626';
}

function scoreLabel(p) {
  if (p >= 85) return 'Excellent';
  if (p >= 75) return 'Proficient';
  if (p >= 65) return 'Developing';
  if (p >= 50) return 'Needs Work';
  return 'Focus Here';
}

export default function ProgressReport({ progress, level, levels, onReset, setView, onLevelChange }) {
  const [activeLevel, setActiveLevel] = useState(level || 'emtp');
  const selectLevel = key => {
    setActiveLevel(key);
    onLevelChange?.(key);
  };
  const startLevel = () => {
    onLevelChange?.(activeLevel);
    setView('study');
  };

  const lvlData = progress[activeLevel] || { answered: 0, correct: 0, byTopic: {} };
  const overall = pct(lvlData.correct, lvlData.answered);
  const topics = Object.entries(lvlData.byTopic || {}).sort((a, b) => {
    return pct(a[1].correct, a[1].answered) - pct(b[1].correct, b[1].answered);
  });

  const weakTopics  = topics.filter(([, d]) => pct(d.correct, d.answered) < 65);
  const strongTopics = topics.filter(([, d]) => pct(d.correct, d.answered) >= 80);

  return (
    <div className="progress-report">
      <div className="report-header">
        <h1>Progress Report</h1>
        <p>Track your performance per level and per topic to guide your next study session.</p>
      </div>

      <div className="report-level-tabs">
        {Object.entries(levels).map(([key, meta]) => (
          <button
            key={key}
            className={`report-level-tab ${activeLevel === key ? 'active' : ''}`}
            style={activeLevel === key ? { backgroundColor: meta.color, borderColor: meta.color } : {}}
            onClick={() => selectLevel(key)}
          >
            {meta.label}
          </button>
        ))}
      </div>

      {lvlData.answered === 0 ? (
        <div className="report-empty">
          <span className="report-empty-icon">📊</span>
          <h2>No data yet for {levels[activeLevel].label}</h2>
          <p>Answer questions in this level to see your progress here.</p>
          <button className="report-start-btn" style={{ backgroundColor: levels[activeLevel].color }} onClick={startLevel}>
            Start Studying →
          </button>
        </div>
      ) : (
        <>
          <div className="report-summary-cards">
            <div className="summary-card">
              <div className="summary-num" style={{ color: scoreColor(overall) }}>{overall}%</div>
              <div className="summary-label">Overall Score</div>
              <div className="summary-sublabel" style={{ color: scoreColor(overall) }}>{scoreLabel(overall)}</div>
            </div>
            <div className="summary-card">
              <div className="summary-num">{lvlData.answered}</div>
              <div className="summary-label">Questions Answered</div>
            </div>
            <div className="summary-card">
              <div className="summary-num" style={{ color: '#16a34a' }}>{lvlData.correct}</div>
              <div className="summary-label">Correct</div>
            </div>
            <div className="summary-card">
              <div className="summary-num" style={{ color: '#dc2626' }}>{lvlData.answered - lvlData.correct}</div>
              <div className="summary-label">Incorrect</div>
            </div>
          </div>

          <div className="report-topic-section">
            <h2>Performance by Topic</h2>
            {topics.length === 0 ? (
              <p className="report-no-topics">No topic-level data yet. Answer more questions across different topics.</p>
            ) : (
              <div className="topic-bars">
                {topics.map(([topic, data]) => {
                  const p = pct(data.correct, data.answered);
                  return (
                    <div key={topic} className="topic-bar-row">
                      <div className="topic-bar-label">
                        <span>{topic}</span>
                        <span className="topic-bar-score" style={{ color: scoreColor(p) }}>{p}% ({data.correct}/{data.answered})</span>
                      </div>
                      <div className="topic-bar-track">
                        <div
                          className="topic-bar-fill"
                          style={{ width: `${p}%`, backgroundColor: scoreColor(p) }}
                        />
                      </div>
                      <span className="topic-score-label" style={{ color: scoreColor(p) }}>{scoreLabel(p)}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {weakTopics.length > 0 && (
            <div className="report-focus-section">
              <h2>📌 Focus These Topics Next</h2>
              <p>Spend 80% of your next session on these areas:</p>
              <div className="focus-chips">
                {weakTopics.map(([topic, data]) => (
                  <span key={topic} className="focus-chip">
                    {topic} — {pct(data.correct, data.answered)}%
                  </span>
                ))}
              </div>
            </div>
          )}

          {strongTopics.length > 0 && (
            <div className="report-strong-section">
              <h2>✅ Strong Topics</h2>
              <div className="focus-chips strong">
                {strongTopics.map(([topic, data]) => (
                  <span key={topic} className="focus-chip strong">
                    {topic} — {pct(data.correct, data.answered)}%
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="report-nremt-info">
            <h2>NREMT Passing Standards</h2>
            <div className="nremt-standards">
              <div className="standard-item">
                <span className="std-label">Passing threshold</span>
                <span className="std-val">~65–70% adjusted for difficulty</span>
              </div>
              <div className="standard-item">
                <span className="std-label">Minimum questions (CAT)</span>
                <span className="std-val">70 questions</span>
              </div>
              <div className="standard-item">
                <span className="std-label">Maximum questions</span>
                <span className="std-val">150 questions (Paramedic: 135)</span>
              </div>
              <div className="standard-item">
                <span className="std-label">Time limit</span>
                <span className="std-val">2.5 hours</span>
              </div>
              <div className="standard-item">
                <span className="std-label">Content areas weighted</span>
                <span className="std-val">Airway, Cardiology, Trauma, Medical, OB/Peds, Operations</span>
              </div>
            </div>
            <p className="nremt-tip">
              <strong>Target 80%+ on this app</strong> to build the buffer needed for the adaptive difficulty of the real NREMT CAT. The actual exam adjusts question difficulty to your level — harder questions indicate you are performing well.
            </p>
          </div>

          <div className="report-reset">
            <button
              className="reset-progress-btn"
              onClick={() => { if (window.confirm(`Reset all ${levels[activeLevel].label} progress? This cannot be undone.`)) onReset(activeLevel); }}
            >
              Reset {levels[activeLevel].label} Progress
            </button>
          </div>
        </>
      )}
    </div>
  );
}
