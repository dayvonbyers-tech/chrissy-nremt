import React from 'react';

const PLANS = [
  {
    key: 'student',
    label: 'Student',
    price: 'Free',
    sub: 'starter',
    badge: 'Practice',
    badgeColor: '#64748b',
    features: [
      'EMT, AEMT, and Paramedic question bank access',
      'Topic, random, study, and test modes',
      'Learning style assessment',
      'Local progress tracking',
    ],
  },
  {
    key: 'school',
    label: 'School Companion',
    price: '$9',
    sub: 'per student / month',
    badge: 'Most Useful',
    badgeColor: '#2563eb',
    popular: true,
    features: [
      'School ID + Student ID access',
      'Student ePCR and third-ride shift logging',
      'NREMT skills/checkoff tracking by level',
      'Per-student database merge from companion app',
      'AEMT and Paramedic SMC exposure tracking',
    ],
  },
  {
    key: 'program',
    label: 'Program',
    price: 'Custom',
    sub: 'school license',
    badge: 'Admin',
    badgeColor: '#7c3aed',
    features: [
      'Instructor dashboard planning',
      'Roster-based access',
      'Instructor signoff workflow',
      'Exportable compliance reports',
      'State/program requirement overrides',
    ],
  },
];

export default function PricingPage({ setView }) {
  return (
    <main className="pricing-page">
      <header className="pricing-header">
        <span className="login-kicker">Pricing</span>
        <h1>Plans for Students and EMS Programs</h1>
        <p>Keep the home screen clean for login while giving schools a clear place to review access levels.</p>
      </header>

      <section className="plan-grid pricing-grid">
        {PLANS.map(plan => (
          <article key={plan.key} className={`plan-card ${plan.popular ? 'plan-popular' : ''}`}>
            {plan.popular && <div className="plan-popular-badge">Most Useful</div>}
            <div className="plan-header">
              <span className="plan-badge" style={{ backgroundColor: plan.badgeColor }}>{plan.badge}</span>
              <h2 className="plan-label">{plan.label}</h2>
              <div className="plan-price">
                <span className="plan-price-num">{plan.price}</span>
                <span className="plan-price-sub">{plan.sub}</span>
              </div>
            </div>
            <ul className="plan-features">
              {plan.features.map(feature => (
                <li key={feature}>
                  <span className="plan-check">✓</span> {feature}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <div className="pricing-actions">
        <button type="button" onClick={() => setView('school')}>School Login</button>
        <button type="button" onClick={() => setView('landing')}>Back Home</button>
      </div>
    </main>
  );
}
