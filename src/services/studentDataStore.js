const DB_PREFIX = 'crissy_student_db';

const safeId = value => String(value || 'unknown')
  .trim()
  .toUpperCase()
  .replace(/[^A-Z0-9_-]/g, '-');

export const getStudentKey = schoolAccess => {
  const schoolId = safeId(schoolAccess?.schoolId);
  const studentId = safeId(schoolAccess?.studentId || schoolAccess?.studentName || 'student');
  const program = safeId(schoolAccess?.program || 'emt');
  return `${DB_PREFIX}:${schoolId}:${studentId}:${program}`;
};

export const createEmptyRecord = schoolAccess => ({
  version: 1,
  schoolId: safeId(schoolAccess?.schoolId),
  studentId: safeId(schoolAccess?.studentId || schoolAccess?.studentName || 'student'),
  studentName: schoolAccess?.studentName || '',
  program: schoolAccess?.program || 'emt',
  activeShift: null,
  progress: {},
  epcrLogs: [],
  updatedAt: new Date().toISOString(),
});

export const loadStudentRecord = schoolAccess => {
  try {
    const saved = JSON.parse(localStorage.getItem(getStudentKey(schoolAccess)));
    return saved || createEmptyRecord(schoolAccess);
  } catch {
    return createEmptyRecord(schoolAccess);
  }
};

export const saveStudentRecord = (schoolAccess, record) => {
  const next = { ...record, updatedAt: new Date().toISOString() };
  localStorage.setItem(getStudentKey(schoolAccess), JSON.stringify(next));
  return next;
};

const mergeProgress = (base = {}, incoming = {}) => {
  const next = { ...base };
  Object.entries(incoming).forEach(([id, value]) => {
    const current = next[id] || { done: 0, attempts: 0 };
    next[id] = {
      done: Math.max(current.done || 0, value?.done || 0),
      attempts: Math.max(current.attempts || 0, value?.attempts || 0),
      completedAt: current.completedAt || value?.completedAt || null,
    };
  });
  return next;
};

const mergeLogs = (base = [], incoming = []) => {
  const byId = new Map(base.map(log => [log.id, log]));
  incoming.forEach(log => {
    if (log?.id) byId.set(log.id, { ...byId.get(log.id), ...log });
  });
  return [...byId.values()].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
};

export const mergeCompanionPayload = (schoolAccess, payload) => {
  const current = loadStudentRecord(schoolAccess);
  const incoming = typeof payload === 'string' ? JSON.parse(payload) : payload;
  const next = {
    ...current,
    progress: mergeProgress(current.progress, incoming.progress),
    epcrLogs: mergeLogs(current.epcrLogs, incoming.epcrLogs || incoming.thirdRideLogs),
  };
  return saveStudentRecord(schoolAccess, next);
};

export const exportStudentRecord = schoolAccess => JSON.stringify(loadStudentRecord(schoolAccess), null, 2);

export const listStudentRecords = () => {
  const records = [];
  for (let index = 0; index < localStorage.length; index += 1) {
    const key = localStorage.key(index);
    if (!key?.startsWith(`${DB_PREFIX}:`)) continue;
    try {
      records.push({ key, record: JSON.parse(localStorage.getItem(key)) });
    } catch {
      // Ignore malformed local records.
    }
  }
  return records.sort((a, b) => String(b.record?.updatedAt || '').localeCompare(String(a.record?.updatedAt || '')));
};

export const buildStateApprovalReport = (record, requirements = []) => {
  const progress = record?.progress || {};
  const rows = requirements.map(item => {
    const itemProgress = progress[item.id] || { done: 0, attempts: 0 };
    const done = itemProgress.done || 0;
    const complete = done >= item.required;
    return {
      id: item.id,
      requirement: item.name,
      required: item.required,
      completed: done,
      attempts: itemProgress.attempts || 0,
      status: complete ? 'Complete' : 'Incomplete',
      completedAt: itemProgress.completedAt || '',
    };
  });
  return {
    schoolId: record?.schoolId,
    studentId: record?.studentId,
    studentName: record?.studentName,
    program: record?.program,
    generatedAt: new Date().toISOString(),
    readyForReview: rows.every(row => row.status === 'Complete'),
    rows,
  };
};
