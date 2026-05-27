import React, { useState } from 'react';

const universalStrategies = [
  {
    title: 'Spaced Repetition',
    icon: '📅',
    description: 'Review material at increasing intervals: 1 day → 3 days → 1 week → 2 weeks → 1 month. Each review before forgetting strengthens long-term retention far more than re-reading.',
    steps: [
      'Day 1: Learn the topic fully',
      'Day 2: Review from memory before checking notes',
      'Day 4: Active recall session — write what you know',
      'Day 11: Quick review and practice test questions',
      'Day 25: Final consolidation before exam',
    ],
    badge: 'Science-Backed',
    badgeColor: '#2563eb',
  },
  {
    title: 'Active Recall',
    icon: '🧠',
    description: 'Close your notes and retrieve information from memory. This is proven to be 2–3× more effective than re-reading. Every time you struggle to recall something and then check, the memory strengthens.',
    steps: [
      'Read a section once, then close everything',
      'Write or say out loud everything you remember',
      'Check your notes for gaps — focus only on what you missed',
      'Repeat the retrieval 24 hours later without reviewing',
      'Use this app\'s Test Mode as an active recall drill',
    ],
    badge: 'Highest Yield',
    badgeColor: '#16a34a',
  },
  {
    title: 'The Feynman Technique',
    icon: '🎓',
    description: 'If you can\'t explain it simply, you don\'t know it yet. Take any EMS concept and teach it out loud as if explaining to a new EMT student. Gaps in your explanation reveal gaps in your knowledge.',
    steps: [
      'Choose a concept: e.g., "Tension Pneumothorax"',
      'Explain it out loud in plain language — no jargon',
      'When you get stuck, go back and study only that gap',
      'Simplify further — use analogies and real-world examples',
      'Repeat until you can explain it start to finish without hesitation',
    ],
    badge: 'Nobel Prize Method',
    badgeColor: '#7c3aed',
  },
  {
    title: 'Deliberate Practice',
    icon: '🎯',
    description: 'Don\'t just study your strengths — deliberately target your weakest topics. After every practice test, identify the bottom 2–3 topics by score and spend 80% of your next session there.',
    steps: [
      'Take a full practice test (use this app\'s Full Test mode)',
      'Sort your results by topic — identify your worst 3',
      'Dedicate 80% of next session to those 3 topics only',
      'Test yourself again in 3 days on the same weak topics',
      'Repeat until weak topics become strengths',
    ],
    badge: 'Expert Development',
    badgeColor: '#d97706',
  },
  {
    title: 'Interleaving',
    icon: '🔀',
    description: 'Mix topics within a single study session instead of doing block studying (all cardiac, then all trauma). Interleaved studying feels harder but produces dramatically better retention and transfer.',
    steps: [
      'Build a session plan: 20 min cardiac, 20 min trauma, 20 min airway',
      'Use the Random Mode on this app — it naturally interleaves topics',
      'When doing flashcards, shuffle the deck — don\'t study by category',
      'Create mixed practice questions that combine two topics',
      'Embrace the difficulty — if it feels harder, it\'s working',
    ],
    badge: 'Cognitive Science',
    badgeColor: '#0284c7',
  },
  {
    title: 'The 2-Minute Test Prep Habit',
    icon: '⏱️',
    description: 'Every day, no matter what, spend at least 2 minutes reviewing EMS material. This keeps memory pathways active and prevents the forgetting curve from wiping out your preparation.',
    steps: [
      'Set a daily phone reminder: "2 minutes EMS review"',
      'Even on rest days — just flip through 5 flashcards',
      'Review one concept while commuting, waiting, or eating',
      'Consistency beats intensity: 30 min/day beats 4 hours/weekend',
      'Track your streak — seeing progress motivates continuation',
    ],
    badge: 'Habit Formation',
    badgeColor: '#dc2626',
  },
];

const nremtSpecific = [
  {
    title: 'Identify and Ignore Fluff',
    content: 'Every NREMT question contains irrelevant information — the patient\'s job, how many days they\'ve had symptoms, what they ate, where the incident occurred. Train yourself to quickly strip fluff and identify: vitals, mechanism, history, and clinical findings. Use Study Mode on this app — the Fluff box shows you exactly what to ignore.',
  },
  {
    title: 'Always Assess Before You Treat',
    content: 'NREMT questions consistently test whether you assess before intervening. The correct answer almost always starts with scene safety, primary survey, or a specific assessment finding — not immediate treatment. Ask yourself: "What would I assess first?" before selecting a treatment answer.',
  },
  {
    title: 'Scene Safety is Never Wrong',
    content: 'If scene safety is an option, it is always correct as the first step. The NREMT will test this repeatedly. BSI/PPE, scene safety, and calling for additional resources are always appropriate first actions.',
  },
  {
    title: 'Transport Over Treatment in Most Cases',
    content: 'The NREMT expects you to recognize when field treatment is limited and rapid transport is the priority. For surgical emergencies (internal bleeding, ectopic pregnancy, aortic dissection), the answer is almost always "rapidly transport" over extended field treatment.',
  },
  {
    title: 'Eliminate Two First',
    content: 'For difficult questions, immediately identify and cross out the two most obviously wrong answers. This converts a 25% guess into a 50% decision. Extreme or dangerous answer choices (never appropriate, no contraindications) are usually the first to eliminate.',
  },
  {
    title: 'Prioritize the ABCs',
    content: 'When confused, ask: "Is the airway threatened? Is breathing compromised? Is circulation failing?" The answer that addresses the highest priority ABC issue is almost always correct. NREMT consistently rewards systematic, priority-based thinking.',
  },
];

const anxietyTools = [
  {
    title: 'Box Breathing (4-4-4-4)',
    steps: ['Inhale through your nose for 4 seconds', 'Hold your breath for 4 seconds', 'Exhale through your mouth for 4 seconds', 'Hold empty for 4 seconds', 'Repeat 4–6 times before starting the exam'],
    why: 'Activates the parasympathetic nervous system, directly counteracting the fight-or-flight response. Used by Navy SEALs and surgeons before high-stakes performance.',
  },
  {
    title: 'The "5% Rule" Mindset',
    steps: ['Before each question, remind yourself: "One question is less than 5% of my score"', '"I can miss this and still pass"', '"My patient needs my clinical reasoning, not my anxiety"', '"I have studied for this. The knowledge is there."'],
    why: 'Test anxiety catastrophizes individual questions. Scaling perspective to 5% interrupts the spiral before it derails focus.',
  },
  {
    title: 'Pre-Exam Routine',
    steps: ['Night before: stop studying at a fixed time (10pm)', 'Get 7–8 hours of sleep — consolidation happens during sleep', 'Morning of: eat a balanced meal, no energy drinks', 'Arrive early — rushing amplifies anxiety', '5 minutes before: box breathing + power posture (stand tall)'],
    why: 'Consistent pre-performance routines are used by elite athletes and surgeons to prime the nervous system for peak performance.',
  },
];

export default function StudyGuide({ profile, setView }) {
  const [activeTab, setActiveTab] = useState('strategies');

  return (
    <div className="study-guide">
      <div className="guide-header">
        <h1>Study Guide</h1>
        <p>Proven methods used by top EMS students — tailored to your learning profile.</p>
        {profile && (
          <div className="guide-profile-chip" style={{ backgroundColor: profile.color }}>
            {profile.icon} Your Profile: {profile.type}
          </div>
        )}
      </div>

      <div className="guide-tabs">
        {[
          { key: 'strategies', label: 'Core Strategies' },
          { key: 'nremt',      label: 'NREMT-Specific' },
          { key: 'anxiety',    label: 'Exam Anxiety Tools' },
          ...(profile ? [{ key: 'profile', label: `${profile.icon} Your Profile Tips` }] : []),
        ].map(tab => (
          <button
            key={tab.key}
            className={`guide-tab ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'strategies' && (
        <div className="guide-section">
          <p className="guide-intro">These six strategies are the most research-validated methods for long-term knowledge retention. Applied consistently, they are significantly more effective than re-reading or cramming.</p>
          <div className="strategy-grid">
            {universalStrategies.map((s, i) => (
              <div key={i} className="strategy-card">
                <div className="strat-top">
                  <span className="strat-icon">{s.icon}</span>
                  <div>
                    <span className="strat-badge" style={{ backgroundColor: s.badgeColor }}>{s.badge}</span>
                    <h3>{s.title}</h3>
                  </div>
                </div>
                <p className="strat-desc">{s.description}</p>
                <div className="strat-steps">
                  <strong>How to apply it:</strong>
                  <ol>{s.steps.map((step, j) => <li key={j}>{step}</li>)}</ol>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'nremt' && (
        <div className="guide-section">
          <p className="guide-intro">The NREMT tests clinical reasoning, not memorization. These strategies reflect how the exam is designed and what distinguishes passing answers from trap answers.</p>
          <div className="nremt-tips-list">
            {nremtSpecific.map((tip, i) => (
              <div key={i} className="nremt-tip-card">
                <div className="nremt-tip-num">{String(i + 1).padStart(2, '0')}</div>
                <div>
                  <h3>{tip.title}</h3>
                  <p>{tip.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'anxiety' && (
        <div className="guide-section">
          <p className="guide-intro">Test anxiety is a performance issue, not a knowledge issue. These tools are used by high-stakes performers across medicine, military, and athletics to manage anxiety and access peak performance.</p>
          <div className="anxiety-tools">
            {anxietyTools.map((tool, i) => (
              <div key={i} className="anxiety-card">
                <h3>{tool.title}</h3>
                <ol>{tool.steps.map((s, j) => <li key={j}>{s}</li>)}</ol>
                <div className="anxiety-why"><strong>Why it works:</strong> {tool.why}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'profile' && profile && (
        <div className="guide-section">
          <div className="profile-detail-header" style={{ borderColor: profile.color }}>
            <span className="profile-big-icon">{profile.icon}</span>
            <div>
              <h2 style={{ color: profile.color }}>{profile.type}</h2>
              <p>{profile.summary}</p>
            </div>
          </div>

          <div className="profile-blocks">
            <div className="profile-block">
              <h3>Your Strengths</h3>
              <ul>{profile.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul>
            </div>
            <div className="profile-block">
              <h3>Watch Out For</h3>
              <ul>{profile.watchOuts.map((s, i) => <li key={i}>{s}</li>)}</ul>
            </div>
            <div className="profile-block full-width">
              <h3>Study Tips Tailored to You</h3>
              <ul>{profile.studyTips.map((s, i) => <li key={i}>{s}</li>)}</ul>
            </div>
            <div className="profile-block full-width">
              <h3>Test-Day Strategies for Your Profile</h3>
              <ul>{profile.testTips.map((s, i) => <li key={i}>{s}</li>)}</ul>
            </div>
            <div className="profile-block full-width">
              <h3>Recommended Resources</h3>
              <ul>{profile.resources.map((s, i) => <li key={i}>{s}</li>)}</ul>
            </div>
          </div>

          {!profile && (
            <button className="take-assess-btn" onClick={() => setView('assessment')}>
              Take the Assessment to See Your Profile →
            </button>
          )}
        </div>
      )}
    </div>
  );
}
