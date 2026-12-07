import { LEGACY_ORDER } from './legacyLessonOrder';

// Lessons are saved by their stable id ("lesson:2.2.3"), so new lessons can be inserted anywhere
// in a module without shifting anyone's progress. Quizzes, projects and finals keep their keys.
export const lessonKey = (lessonId) => `lesson:${lessonId}`;

const OLD = /^((?:m|j)\d+-\d+)-lesson-(\d+)$/;

/** Turn old position keys ("m2-2-lesson-3") into id keys, using the order the lessons had back then. */
export function migrateProgress(progress) {
  if (!progress || typeof progress !== 'object') return {};
  let changed = false;
  const out = {};
  Object.entries(progress).forEach(([k, v]) => {
    const m = k.match(OLD);
    const id = m && LEGACY_ORDER[m[1]]?.[Number(m[2])];
    if (id) { if (v) out[lessonKey(id)] = true; changed = true; } else out[k] = v;
  });
  return changed ? out : progress;
}
