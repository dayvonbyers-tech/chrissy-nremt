import React, { useMemo, useState } from 'react';
import { loadStudentRecord, saveStudentRecord } from '../services/studentDataStore';

export const SKILL_REQUIREMENTS = {
  emt: {
    label: 'EMT',
    color: '#16a34a',
    summary: 'State-approved BLS psychomotor checkoffs. Use this as a school skills lab companion and adjust to your state/program policy.',
    groups: [
      {
        title: 'Core Psychomotor Stations',
        note: 'Classic EMT skill sheet stations commonly used by state EMS offices and training programs.',
        items: [
          { id: 'emt-trauma', name: 'Patient Assessment / Management - Trauma', required: 1 },
          { id: 'emt-medical', name: 'Patient Assessment / Management - Medical', required: 1 },
          { id: 'emt-bvm-adult', name: 'BVM Ventilation of an Apneic Adult Patient', required: 1 },
          { id: 'emt-oxygen-nrb', name: 'Oxygen Administration by Non-Rebreather Mask', required: 1 },
          { id: 'emt-cardiac-aed', name: 'Cardiac Arrest Management / AED', required: 1 },
          { id: 'emt-bleeding-shock', name: 'Bleeding Control / Shock Management', required: 1 },
          { id: 'emt-long-bone', name: 'Long Bone Immobilization', required: 1 },
          { id: 'emt-joint', name: 'Joint Immobilization', required: 1 },
          { id: 'emt-spinal-seated', name: 'Spinal Immobilization - Seated Patient', required: 1 },
          { id: 'emt-spinal-supine', name: 'Spinal Immobilization - Supine Patient', required: 1 },
        ],
      },
      {
        title: 'School Companion Add-ons',
        note: 'Common lab competencies many programs also track for readiness.',
        items: [
          { id: 'emt-naloxone', name: 'Naloxone Administration', required: 1 },
          { id: 'emt-glucose-check', name: 'Capillary Blood Glucose', required: 1 },
          { id: 'emt-med-assist', name: 'Medication Assistance / Administration Review', required: 1 },
          { id: 'emt-radio-report', name: 'Radio Report / Hand-off Report', required: 1 },
        ],
      },
    ],
  },
  aemt: {
    label: 'AEMT',
    color: '#d97706',
    summary: 'AEMT uses Student Minimum Competency tracking verified by the program director, with state EMS office requirements taking priority.',
    groups: [
      {
        title: 'Age Exposures',
        note: 'Total minimum exposure target: 50 simulated/live patient exposures.',
        items: [
          { id: 'aemt-age-peds', name: 'Pediatric patients with pathologies or complaints', required: 5 },
          { id: 'aemt-age-adult', name: 'Adult patients', required: 15 },
          { id: 'aemt-age-geriatric', name: 'Geriatric patients', required: 15 },
        ],
      },
      {
        title: 'Pathology / Complaint Exposures',
        note: 'Student conducts assessment and management plan with minimal to no assistance.',
        items: [
          { id: 'aemt-cond-trauma', name: 'Trauma', required: 5 },
          { id: 'aemt-cond-psych', name: 'Psychiatric / Behavioral', required: 5 },
          { id: 'aemt-cond-ob', name: 'Uncomplicated and complicated OB delivery', required: 3, simulation: true },
          { id: 'aemt-cond-neonate', name: 'Distressed neonate', required: 3, simulation: true },
          { id: 'aemt-cond-cardiac', name: 'Cardiac pathologies or complaints', required: 5 },
          { id: 'aemt-cond-arrest', name: 'Cardiac arrest', required: 5, simulation: true },
          { id: 'aemt-cond-neuro', name: 'Medical neurologic complaints', required: 5 },
          { id: 'aemt-cond-resp', name: 'Respiratory complaints', required: 5 },
          { id: 'aemt-cond-other', name: 'Other medical conditions or complaints', required: 5 },
        ],
      },
      {
        title: 'Motor Skills',
        note: 'Track successful performances. Items marked as simulation-permitted may be completed in lab/simulation per program policy.',
        items: [
          { id: 'aemt-venous-sampling', name: 'Venous blood sampling', required: 4, simulation: true },
          { id: 'aemt-iv-access', name: 'Establishing intravenous access', required: 20, successRate: true },
          { id: 'aemt-iv-bolus', name: 'Administer IV bolus medication', required: 10, simulation: true, successRate: true },
          { id: 'aemt-im', name: 'Administer IM injection', required: 2, simulation: true },
          { id: 'aemt-intranasal', name: 'Intranasal medication', required: 2, simulation: true },
          { id: 'aemt-io-access', name: 'Establishing intraosseous access', required: 2, simulation: true },
          { id: 'aemt-io-med', name: 'Intraosseous medication', required: 2, simulation: true },
          { id: 'aemt-bvm', name: 'Positive pressure ventilation with BVM', required: 10, simulation: true },
          { id: 'aemt-et-suction', name: 'Endotracheal suctioning', required: 2, simulation: true },
          { id: 'aemt-sga', name: 'Supraglottic airway insertion', required: 10, simulation: true, successRate: true },
          { id: 'aemt-defib', name: 'Defibrillation - automated and semi-automated', required: 2, simulation: true },
          { id: 'aemt-compressions', name: 'Chest compressions', required: 2, simulation: true },
          { id: 'aemt-etco2', name: 'EtCO2 monitoring and waveform capnography interpretation', required: 10, simulation: true, successRate: true },
        ],
      },
      {
        title: 'Field / Capstone',
        note: 'Competent prehospital assessment and management while functioning as team member or team leader.',
        items: [
          { id: 'aemt-field', name: 'Field experience: team leader or team member', required: 5 },
          { id: 'aemt-capstone', name: 'Capstone: team leader with minimal to no assistance', required: 5 },
        ],
      },
    ],
  },
  emtp: {
    label: 'Paramedic',
    color: '#dc2626',
    summary: 'Paramedic uses CoAEMSP Student Minimum Competency tracking, including ages, complaints, motor skills, and capstone team leads.',
    groups: [
      {
        title: 'Age Exposures',
        note: 'Total target from the CoAEMSP matrix: 108 formative plus competency evaluations.',
        items: [
          { id: 'emtp-age-neonate', name: 'Neonate', required: 2 },
          { id: 'emtp-age-infant', name: 'Infant', required: 2 },
          { id: 'emtp-age-toddler', name: 'Toddler', required: 2 },
          { id: 'emtp-age-preschool', name: 'Preschool', required: 2 },
          { id: 'emtp-age-school', name: 'School-aged / Preadolescent', required: 2 },
          { id: 'emtp-age-adolescent', name: 'Adolescent', required: 2 },
          { id: 'emtp-age-peds-total', name: 'Pediatric patients with pathologies or complaints', required: 30 },
          { id: 'emtp-age-adult', name: 'Adult patients', required: 60 },
          { id: 'emtp-age-geriatric', name: 'Geriatric patients', required: 18 },
        ],
      },
      {
        title: 'Pathology / Complaint Exposures',
        note: 'Includes required simulations before capstone for selected high-risk scenarios.',
        items: [
          { id: 'emtp-cond-trauma', name: 'Trauma', required: 27 },
          { id: 'emtp-cond-psych', name: 'Psychiatric / Behavioral', required: 18 },
          { id: 'emtp-cond-ob-normal', name: 'OB delivery with normal newborn care', required: 6, simulation: true },
          { id: 'emtp-cond-ob-complicated', name: 'Complicated OB delivery', required: 4, simulation: true },
          { id: 'emtp-cond-neonate', name: 'Distressed neonate', required: 4, simulation: true },
          { id: 'emtp-cond-cardiac', name: 'Cardiac pathologies or complaints', required: 18 },
          { id: 'emtp-cond-arrest', name: 'Cardiac arrest', required: 3, simulation: true },
          { id: 'emtp-cond-dysrhythmia', name: 'Cardiac dysrhythmias', required: 16 },
          { id: 'emtp-cond-neuro', name: 'Medical neurologic complaints', required: 12 },
          { id: 'emtp-cond-resp', name: 'Respiratory complaints', required: 12 },
          { id: 'emtp-cond-other', name: 'Other medical conditions or complaints', required: 18 },
        ],
      },
      {
        title: 'Motor Skills',
        note: 'Track successful performances; selected skills also require success-rate reporting.',
        items: [
          { id: 'emtp-iv-access', name: 'Establish IV access', required: 27, successRate: true },
          { id: 'emtp-iv-infusion', name: 'Administer IV infusion medication', required: 4, simulation: true },
          { id: 'emtp-iv-bolus', name: 'Administer IV bolus medication', required: 12, successRate: true },
          { id: 'emtp-im', name: 'Administer IM injection', required: 4 },
          { id: 'emtp-io', name: 'Establish IO access', required: 6, simulation: true },
          { id: 'emtp-bvm', name: 'Positive pressure ventilation with BVM', required: 14, simulation: true },
          { id: 'emtp-eti', name: 'Oral endotracheal intubation', required: 12, simulation: true, successRate: true },
          { id: 'emtp-et-suction', name: 'Endotracheal suctioning', required: 4, simulation: true },
          { id: 'emtp-magill', name: 'FBAO removal with Magill forceps', required: 4, simulation: true },
          { id: 'emtp-cric', name: 'Cricothyrotomy', required: 4, simulation: true },
          { id: 'emtp-sga', name: 'Supraglottic airway insertion', required: 12, simulation: true },
          { id: 'emtp-needle', name: 'Needle decompression of the chest', required: 4, simulation: true },
          { id: 'emtp-cardiovert', name: 'Synchronized cardioversion', required: 4, simulation: true },
          { id: 'emtp-defib', name: 'Defibrillation', required: 4, simulation: true },
          { id: 'emtp-pacing', name: 'Transcutaneous pacing', required: 4, simulation: true },
          { id: 'emtp-compressions', name: 'Chest compressions', required: 4, simulation: true },
        ],
      },
      {
        title: 'Field / Capstone',
        note: 'Prehospital leadership and transport decision-making.',
        items: [
          { id: 'emtp-field', name: 'Field experience: team leader or team member', required: 30 },
          { id: 'emtp-capstone', name: 'Capstone field internship team leads', required: 20 },
        ],
      },
    ],
  },
};

const getItemProgress = (progress, id) => progress[id] || { done: 0, attempts: 0 };

export const getAllItems = levelData => levelData.groups.flatMap(group => group.items);

const AGE_OPTIONS = {
  emt: [],
  aemt: [
    { label: 'Pediatric pathology/complaint', skillId: 'aemt-age-peds' },
    { label: 'Adult', skillId: 'aemt-age-adult' },
    { label: 'Geriatric', skillId: 'aemt-age-geriatric' },
  ],
  emtp: [
    { label: 'Neonate', skillId: 'emtp-age-neonate', also: 'emtp-age-peds-total' },
    { label: 'Infant', skillId: 'emtp-age-infant', also: 'emtp-age-peds-total' },
    { label: 'Toddler', skillId: 'emtp-age-toddler', also: 'emtp-age-peds-total' },
    { label: 'Preschool', skillId: 'emtp-age-preschool', also: 'emtp-age-peds-total' },
    { label: 'School-aged / Preadolescent', skillId: 'emtp-age-school', also: 'emtp-age-peds-total' },
    { label: 'Adolescent', skillId: 'emtp-age-adolescent', also: 'emtp-age-peds-total' },
    { label: 'Adult', skillId: 'emtp-age-adult' },
    { label: 'Geriatric', skillId: 'emtp-age-geriatric' },
  ],
};

const CONDITION_OPTIONS = {
  emt: [],
  aemt: [
    { label: 'Trauma', skillId: 'aemt-cond-trauma' },
    { label: 'Psychiatric / Behavioral', skillId: 'aemt-cond-psych' },
    { label: 'OB delivery', skillId: 'aemt-cond-ob' },
    { label: 'Distressed neonate', skillId: 'aemt-cond-neonate' },
    { label: 'Cardiac complaint', skillId: 'aemt-cond-cardiac' },
    { label: 'Cardiac arrest', skillId: 'aemt-cond-arrest' },
    { label: 'Neurologic complaint', skillId: 'aemt-cond-neuro' },
    { label: 'Respiratory complaint', skillId: 'aemt-cond-resp' },
    { label: 'Other medical complaint', skillId: 'aemt-cond-other' },
  ],
  emtp: [
    { label: 'Trauma', skillId: 'emtp-cond-trauma' },
    { label: 'Psychiatric / Behavioral', skillId: 'emtp-cond-psych' },
    { label: 'Normal OB delivery', skillId: 'emtp-cond-ob-normal' },
    { label: 'Complicated OB delivery', skillId: 'emtp-cond-ob-complicated' },
    { label: 'Distressed neonate', skillId: 'emtp-cond-neonate' },
    { label: 'Cardiac complaint', skillId: 'emtp-cond-cardiac' },
    { label: 'Cardiac arrest', skillId: 'emtp-cond-arrest' },
    { label: 'Cardiac dysrhythmia', skillId: 'emtp-cond-dysrhythmia' },
    { label: 'Neurologic complaint', skillId: 'emtp-cond-neuro' },
    { label: 'Respiratory complaint', skillId: 'emtp-cond-resp' },
    { label: 'Other medical complaint', skillId: 'emtp-cond-other' },
  ],
};

export default function SkillsTracker({ level, levels, schoolAccess }) {
  const initialLevel = level || 'emt';
  const [activeLevel, setActiveLevel] = useState(initialLevel);
  const [studentRecord, setStudentRecord] = useState(() => loadStudentRecord(schoolAccess));
  const [shiftForm, setShiftForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    unit: '',
    site: '',
    preceptor: '',
    role: 'Team Member',
  });
  const [rideForm, setRideForm] = useState({
    patientInitials: '',
    patientAge: '',
    ageGroupSkillId: '',
    sex: '',
    complaintSkillId: '',
    chiefComplaint: '',
    acuity: 'Stable',
    disposition: 'Transported',
    summary: '',
    linkedSkills: [],
  });

  const levelData = SKILL_REQUIREMENTS[activeLevel];
  const allItems = useMemo(() => getAllItems(levelData), [levelData]);
  const progress = studentRecord.progress || {};
  const epcrLogs = studentRecord.epcrLogs || [];
  const activeShift = studentRecord.activeShift || null;
  const ageOptions = AGE_OPTIONS[activeLevel] || [];
  const conditionOptions = CONDITION_OPTIONS[activeLevel] || [];
  const totals = allItems.reduce((acc, item) => {
    const itemProgress = getItemProgress(progress, item.id);
    acc.required += item.required;
    acc.done += Math.min(itemProgress.done || 0, item.required);
    return acc;
  }, { done: 0, required: 0 });
  const overallPct = totals.required ? Math.round((totals.done / totals.required) * 100) : 0;

  const saveRecord = next => {
    setStudentRecord(saveStudentRecord(schoolAccess, next));
  };

  const saveProgress = nextProgress => {
    saveRecord({ ...studentRecord, progress: nextProgress });
  };

  const saveEpcrLogs = nextLogs => {
    saveRecord({ ...studentRecord, epcrLogs: nextLogs });
  };

  const updateItem = (id, field, delta) => {
    const next = { ...progress };
    const current = getItemProgress(next, id);
    next[id] = {
      done: Math.max(0, (current.done || 0) + (field === 'done' ? delta : 0)),
      attempts: Math.max(0, (current.attempts || 0) + (field === 'attempts' ? delta : 0)),
    };
    saveProgress(next);
  };

  const markComplete = item => {
    const next = { ...progress };
    const current = getItemProgress(next, item.id);
    next[item.id] = {
      done: item.required,
      attempts: Math.max(current.attempts || 0, item.required),
      completedAt: current.completedAt || new Date().toISOString(),
    };
    saveProgress(next);
  };

  const resetLevel = () => {
    if (!window.confirm(`Reset all ${levelData.label} skills progress?`)) return;
    const ids = new Set(allItems.map(item => item.id));
    const next = Object.fromEntries(Object.entries(progress).filter(([id]) => !ids.has(id)));
    saveProgress(next);
  };

  const startShift = event => {
    event.preventDefault();
    const shift = {
      id: crypto.randomUUID ? crypto.randomUUID() : `shift-${Date.now()}`,
      schoolId: schoolAccess?.schoolId || 'UNASSIGNED',
      studentId: schoolAccess?.studentId || 'UNASSIGNED',
      level: activeLevel,
      date: shiftForm.date,
      unit: shiftForm.unit.trim(),
      site: shiftForm.site.trim(),
      preceptor: shiftForm.preceptor.trim(),
      role: shiftForm.role,
      startedAt: new Date().toISOString(),
    };
    saveRecord({ ...studentRecord, activeShift: shift });
  };

  const getMappedSkillIds = log => {
    const ids = new Set();
    const ageOption = ageOptions.find(option => option.skillId === log.ageGroupSkillId);
    if (ageOption?.skillId) ids.add(ageOption.skillId);
    if (ageOption?.also) ids.add(ageOption.also);
    if (log.complaintSkillId) ids.add(log.complaintSkillId);
    (log.linkedSkills || []).forEach(skill => ids.add(skill.id));
    return [...ids];
  };

  const applySkillIdsToProgress = (skillIds, baseProgress) => {
    const nextProgress = { ...baseProgress };
    skillIds.forEach(id => {
      const skill = allItems.find(item => item.id === id);
      if (!skill) return;
      const current = getItemProgress(nextProgress, id);
      const nextDone = Math.max(0, (current.done || 0) + 1);
      nextProgress[id] = {
        done: nextDone,
        attempts: Math.max((current.attempts || 0) + 1, nextDone),
        completedAt: nextDone >= skill.required
          ? current.completedAt || new Date().toISOString()
          : current.completedAt || null,
      };
    });
    return nextProgress;
  };

  const addThirdRideLog = event => {
    event.preventDefault();
    if (!activeShift) return;
    const linkedSkills = allItems.filter(item => rideForm.linkedSkills.includes(item.id));
    const ageOption = ageOptions.find(option => option.skillId === rideForm.ageGroupSkillId);
    const conditionOption = conditionOptions.find(option => option.skillId === rideForm.complaintSkillId);
    const log = {
      id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}`,
      schoolId: schoolAccess?.schoolId || 'UNASSIGNED',
      studentId: schoolAccess?.studentId || 'UNASSIGNED',
      studentName: schoolAccess?.studentName || '',
      shiftId: activeShift.id,
      level: activeLevel,
      date: activeShift.date,
      unit: activeShift.unit,
      site: activeShift.site,
      preceptor: activeShift.preceptor,
      role: activeShift.role,
      contacts: 1,
      patientInitials: rideForm.patientInitials.trim(),
      patientAge: rideForm.patientAge.trim(),
      ageGroupSkillId: rideForm.ageGroupSkillId,
      ageGroupLabel: ageOption?.label || '',
      sex: rideForm.sex,
      complaintSkillId: rideForm.complaintSkillId,
      complaintCategory: conditionOption?.label || '',
      chiefComplaint: rideForm.chiefComplaint.trim(),
      acuity: rideForm.acuity,
      disposition: rideForm.disposition,
      summary: rideForm.summary.trim(),
      linkedSkills: linkedSkills.map(skill => ({ id: skill.id, name: skill.name })),
      syncStatus: 'pending',
      createdAt: new Date().toISOString(),
    };

    saveRecord({ ...studentRecord, epcrLogs: [log, ...epcrLogs] });

    setRideForm({
      patientInitials: '',
      patientAge: '',
      ageGroupSkillId: '',
      sex: '',
      complaintSkillId: '',
      chiefComplaint: '',
      acuity: 'Stable',
      disposition: 'Transported',
      summary: '',
      linkedSkills: [],
    });
  };

  const syncActiveShift = () => {
    if (!activeShift) return;
    const pendingLogs = epcrLogs.filter(log => log.shiftId === activeShift.id && log.syncStatus !== 'synced');
    let nextProgress = { ...progress };
    pendingLogs.forEach(log => {
      nextProgress = applySkillIdsToProgress(getMappedSkillIds(log), nextProgress);
    });
    const syncedLogs = epcrLogs.map(log => (
      log.shiftId === activeShift.id
        ? { ...log, syncStatus: 'synced', syncedAt: new Date().toISOString(), mappedSkillIds: getMappedSkillIds(log) }
        : log
    ));
    saveRecord({ ...studentRecord, progress: nextProgress, epcrLogs: syncedLogs, activeShift: null });
    setShiftForm({
      date: new Date().toISOString().slice(0, 10),
      unit: '',
      site: '',
      preceptor: '',
      role: 'Team Member',
    });
  };

  const toggleRideSkill = id => {
    const selected = new Set(rideForm.linkedSkills);
    if (selected.has(id)) {
      selected.delete(id);
    } else {
      selected.add(id);
    }
    setRideForm({ ...rideForm, linkedSkills: [...selected] });
  };

  const deleteThirdRideLog = id => {
    saveEpcrLogs(epcrLogs.filter(log => log.id !== id));
  };

  const visibleRideLogs = epcrLogs.filter(log => {
    const schoolMatches = !schoolAccess?.schoolId || log.schoolId === schoolAccess.schoolId;
    const studentMatches = !schoolAccess?.studentId || log.studentId === schoolAccess.studentId;
    const levelMatches = log.level === activeLevel;
    return schoolMatches && studentMatches && levelMatches;
  });
  const pendingEpcrSkillCounts = visibleRideLogs
    .filter(log => log.syncStatus !== 'synced')
    .reduce((counts, log) => {
      getMappedSkillIds(log).forEach(id => {
        counts[id] = (counts[id] || 0) + 1;
      });
      return counts;
    }, {});
  const getRemainingForItem = item => {
    const itemProgress = getItemProgress(progress, item.id);
    const syncedDone = itemProgress.done || 0;
    const pendingDone = pendingEpcrSkillCounts[item.id] || 0;
    return Math.max(0, item.required - syncedDone - pendingDone);
  };
  const epcrSelectableItems = allItems.filter(item => getRemainingForItem(item) > 0 || rideForm.linkedSkills.includes(item.id));
  const rideContacts = visibleRideLogs.reduce((sum, log) => sum + (Number(log.contacts) || 0), 0);
  const activeShiftLogs = activeShift ? visibleRideLogs.filter(log => log.shiftId === activeShift.id) : [];
  const pendingShiftLogs = activeShiftLogs.filter(log => log.syncStatus !== 'synced');

  return (
    <div className="skills-page">
      <header className="skills-hero" style={{ borderColor: levelData.color }}>
        <div>
          <span className="skills-kicker">School Companion</span>
          <h1>Skills & Checkoffs</h1>
          <p>{levelData.summary}</p>
          {schoolAccess && (
            <p className="skills-school-line">
              School ID: <strong>{schoolAccess.schoolId}</strong>
              {schoolAccess.studentId ? ` | Student ID: ${schoolAccess.studentId}` : ''}
              {schoolAccess.studentName ? ` | Student: ${schoolAccess.studentName}` : ''}
            </p>
          )}
        </div>
        <div className="skills-overall">
          <strong>{overallPct}%</strong>
          <span>{totals.done} of {totals.required}</span>
        </div>
      </header>

      <div className="skills-level-tabs">
        {Object.entries(SKILL_REQUIREMENTS).map(([key, data]) => (
          <button
            key={key}
            type="button"
            className={`skills-level-tab ${activeLevel === key ? 'active' : ''}`}
            style={activeLevel === key ? { backgroundColor: data.color, borderColor: data.color } : {}}
            onClick={() => setActiveLevel(key)}
          >
            {levels?.[key]?.label || data.label}
          </button>
        ))}
      </div>

      <section className="skills-source-note">
        <strong>How to use this:</strong> Log school lab signoffs, simulation passes, clinical exposures, and field/capstone encounters here. Your instructor, program director, medical director, and state EMS office still determine official completion.
      </section>

      <section className="third-ride-panel">
        <div className="third-ride-head">
          <div>
            <span className="skills-kicker">Field Experience</span>
            <h2>Student ePCR / Third-Ride Log</h2>
            <p>Start the shift once, then each ePCR uses that shift information until you sync the shift into the NREMT checkoff tracker.</p>
          </div>
          <div className="third-ride-stats">
            <strong>{visibleRideLogs.length}</strong>
            <span>rides</span>
            <strong>{rideContacts}</strong>
            <span>contacts</span>
          </div>
        </div>

        {!activeShift ? (
          <form className="third-ride-form start-shift-form" onSubmit={startShift}>
            <label>
              Shift date
              <input
                type="date"
                value={shiftForm.date}
                onChange={event => setShiftForm({ ...shiftForm, date: event.target.value })}
                required
              />
            </label>
            <label>
              Unit
              <input
                value={shiftForm.unit}
                onChange={event => setShiftForm({ ...shiftForm, unit: event.target.value })}
                placeholder="Medic 4"
                required
              />
            </label>
            <label>
              Site / Station
              <input
                value={shiftForm.site}
                onChange={event => setShiftForm({ ...shiftForm, site: event.target.value })}
                placeholder="Station 2"
              />
            </label>
            <label>
              Preceptor
              <input
                value={shiftForm.preceptor}
                onChange={event => setShiftForm({ ...shiftForm, preceptor: event.target.value })}
                placeholder="Name or initials"
                required
              />
            </label>
            <label>
              Default role
              <select value={shiftForm.role} onChange={event => setShiftForm({ ...shiftForm, role: event.target.value })}>
                <option>Observer</option>
                <option>Team Member</option>
                <option>Team Leader</option>
              </select>
            </label>
            <button type="submit">Start Shift Before ePCR</button>
          </form>
        ) : (
          <section className="active-shift-banner">
            <div>
              <strong>Active shift</strong>
              <span>{activeShift.date} | {activeShift.unit}{activeShift.site ? ` - ${activeShift.site}` : ''} | Preceptor: {activeShift.preceptor} | {activeShift.role}</span>
            </div>
            <button type="button" onClick={syncActiveShift} disabled={pendingShiftLogs.length === 0}>
              Sync Shift to Checkoffs ({pendingShiftLogs.length})
            </button>
          </section>
        )}

        <form className="third-ride-form" onSubmit={addThirdRideLog}>
          <label>
            Patient initials
            <input
              value={rideForm.patientInitials}
              onChange={event => setRideForm({ ...rideForm, patientInitials: event.target.value })}
              placeholder="Optional"
              disabled={!activeShift}
            />
          </label>
          <label>
            Exact age
            <input
              value={rideForm.patientAge}
              onChange={event => setRideForm({ ...rideForm, patientAge: event.target.value })}
              placeholder="67, 8 months, newborn"
              disabled={!activeShift}
            />
          </label>
          <label>
            NREMT age bucket
            <select
              value={rideForm.ageGroupSkillId}
              onChange={event => setRideForm({ ...rideForm, ageGroupSkillId: event.target.value })}
              disabled={!activeShift}
            >
              <option value="">Select age bucket</option>
              {ageOptions.map(option => (
                <option key={option.skillId} value={option.skillId}>{option.label}</option>
              ))}
            </select>
          </label>
          <label>
            Sex
            <select value={rideForm.sex} onChange={event => setRideForm({ ...rideForm, sex: event.target.value })} disabled={!activeShift}>
              <option value="">Select</option>
              <option>Female</option>
              <option>Male</option>
              <option>Unknown / Not recorded</option>
            </select>
          </label>
          <label>
            NREMT complaint bucket
            <select
              value={rideForm.complaintSkillId}
              onChange={event => setRideForm({ ...rideForm, complaintSkillId: event.target.value })}
              disabled={!activeShift}
            >
              <option value="">Select complaint bucket</option>
              {conditionOptions.map(option => (
                <option key={option.skillId} value={option.skillId}>{option.label}</option>
              ))}
            </select>
          </label>
          <label>
            Chief complaint
            <input
              value={rideForm.chiefComplaint}
              onChange={event => setRideForm({ ...rideForm, chiefComplaint: event.target.value })}
              placeholder="Chest pain, trauma, SOB"
              disabled={!activeShift}
            />
          </label>
          <label>
            Acuity
            <select value={rideForm.acuity} onChange={event => setRideForm({ ...rideForm, acuity: event.target.value })} disabled={!activeShift}>
              <option>Stable</option>
              <option>Potentially unstable</option>
              <option>Unstable</option>
              <option>Critical</option>
            </select>
          </label>
          <label>
            Disposition
            <select value={rideForm.disposition} onChange={event => setRideForm({ ...rideForm, disposition: event.target.value })} disabled={!activeShift}>
              <option>Transported</option>
              <option>Refusal</option>
              <option>Treated / No transport</option>
              <option>Cancelled</option>
              <option>Other</option>
            </select>
          </label>
          <fieldset className="epcr-skills-fieldset">
            <legend>Skills performed during this ePCR</legend>
            <div className="epcr-skills-grid">
              {epcrSelectableItems.map(item => (
                <label key={item.id} className="epcr-skill-option">
                  <input
                    type="checkbox"
                    checked={rideForm.linkedSkills.includes(item.id)}
                    onChange={() => toggleRideSkill(item.id)}
                    disabled={!activeShift}
                  />
                  <span>{item.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className="third-ride-summary">
            ePCR notes
            <textarea
              value={rideForm.summary}
              onChange={event => setRideForm({ ...rideForm, summary: event.target.value })}
              placeholder="Brief narrative, assessment findings, interventions, preceptor feedback, or instructor notes."
              disabled={!activeShift}
            />
          </label>
          <button type="submit" disabled={!activeShift}>Save ePCR to Active Shift</button>
        </form>

        <div className="third-ride-list">
          {visibleRideLogs.length === 0 ? (
            <p className="third-ride-empty">No third rides logged for this level yet.</p>
          ) : visibleRideLogs.map(log => (
            <article className="third-ride-entry" key={log.id}>
              <div>
                <strong>{log.date}</strong>
                <span>{log.role} | {log.contacts} contacts</span>
              </div>
              <p>{log.unit || 'Unit not listed'}{log.preceptor ? ` | Preceptor: ${log.preceptor}` : ''}</p>
              <p>Status: {log.syncStatus === 'synced' ? 'Synced to checkoffs' : 'Pending shift sync'}</p>
              {(log.patientAge || log.chiefComplaint || log.disposition) && (
                <p>
                  {[log.patientAge, log.ageGroupLabel, log.sex, log.complaintCategory, log.chiefComplaint, log.acuity, log.disposition].filter(Boolean).join(' | ')}
                </p>
              )}
              {log.linkedSkills?.length > 0 && (
                <p>Auto-populated checkoffs: {log.linkedSkills.map(skill => skill.name).join(', ')}</p>
              )}
              {log.summary && <p>{log.summary}</p>}
              <button type="button" onClick={() => deleteThirdRideLog(log.id)}>Delete</button>
            </article>
          ))}
        </div>
      </section>

      <div className="skills-groups">
        {levelData.groups.map(group => (
          <section className="skills-group" key={group.title}>
            <div className="skills-group-head">
              <div>
                <h2>{group.title}</h2>
                <p>{group.note}</p>
              </div>
            </div>

            <div className="skill-row-list">
              {group.items.filter(item => getRemainingForItem(item) > 0).map(item => {
                const itemProgress = getItemProgress(progress, item.id);
                const done = itemProgress.done || 0;
                const attempts = itemProgress.attempts || 0;
                const pendingDone = pendingEpcrSkillCounts[item.id] || 0;
                const pct = Math.min(100, Math.round((done / item.required) * 100));
                const successRate = attempts > 0 ? Math.round((done / attempts) * 100) : 0;

                return (
                  <article className={`skill-row ${done >= item.required ? 'complete' : ''}`} key={item.id}>
                    <div className="skill-row-main">
                      <div className="skill-row-title">
                        <h3>{item.name}</h3>
                        <div className="skill-tags">
                          {item.simulation && <span>Simulation permitted</span>}
                          {item.successRate && <span>Report success rate</span>}
                        </div>
                      </div>
                      <div className="skill-meter" aria-label={`${item.name} progress ${pct}%`}>
                        <div style={{ width: `${pct}%`, backgroundColor: levelData.color }} />
                      </div>
                    </div>

                    <div className="skill-counts">
                      <div>
                        <strong>{done}</strong>
                        <span>of {item.required}</span>
                      </div>
                      {pendingDone > 0 && (
                        <div>
                          <strong>+{pendingDone}</strong>
                          <span>pending ePCR</span>
                        </div>
                      )}
                      {item.successRate && (
                        <div>
                          <strong>{successRate}%</strong>
                          <span>{attempts} attempts</span>
                        </div>
                      )}
                    </div>

                    <div className="skill-actions">
                      <button type="button" onClick={() => updateItem(item.id, 'done', -1)}>-</button>
                      <button type="button" onClick={() => updateItem(item.id, 'done', 1)}>Pass</button>
                      {item.successRate && (
                        <button type="button" onClick={() => updateItem(item.id, 'attempts', 1)}>Attempt</button>
                      )}
                      <button type="button" onClick={() => markComplete(item)}>Complete</button>
                    </div>
                  </article>
                );
              })}
              {group.items.every(item => getRemainingForItem(item) === 0) && (
                <p className="skills-group-complete">All items in this section are completed or already captured in pending ePCRs.</p>
              )}
            </div>
          </section>
        ))}
      </div>

      <div className="skills-footer-actions">
        <button type="button" className="reset-progress-btn" onClick={resetLevel}>
          Reset {levelData.label} Skills
        </button>
      </div>
    </div>
  );
}
