// What content actually exists. The curriculum lists every planned lesson; only some have been written.
// Everything that shows counts or "Coming soon" labels goes through here, so the site never advertises
// lessons that are not there yet.
import { getLessonContent } from '../content/lessons';

const readyCache = new Map();

export function lessonReady(lesson) {
  if (!readyCache.has(lesson.id)) readyCache.set(lesson.id, !!getLessonContent(lesson.id));
  return readyCache.get(lesson.id);
}

export const moduleReady = (mod) => mod.lessons.some(lessonReady);

// Counts for one course: written lessons and modules, and how many are still planned.
export function courseStats(course) {
  const modules = course.sections.flatMap((s) => s.modules);
  const lessons = modules.flatMap((m) => m.lessons);
  const readyModules = modules.filter(moduleReady).length;
  const readyLessons = lessons.filter(lessonReady).length;
  return {
    lessons: readyLessons,
    modules: readyModules,
    plannedLessons: lessons.length - readyLessons,
    plannedModules: modules.length - readyModules,
    open: readyLessons > 0,
  };
}

// Site-wide totals over the given courses: only written content, and only courses that have some.
export function siteStats(courses) {
  const all = courses.map(courseStats);
  return {
    lessons: all.reduce((n, s) => n + s.lessons, 0),
    modules: all.reduce((n, s) => n + s.modules, 0),
    courses: all.filter((s) => s.open).length,
  };
}
