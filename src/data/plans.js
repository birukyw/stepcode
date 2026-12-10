// StepCode Pro: which content is free, and how a learner unlocks the rest.
//
// Payment is manual for now: a learner sends money by Telebirr, then sends the receipt number and the
// email of their StepCode account. You check the payment on your own phone and mark the account Pro in
// Supabase (see LAUNCH.md). Pro status lives in the user's app_metadata, which only the Supabase dashboard
// or SQL can change: learners cannot give themselves Pro from the browser.
//
// The paywall stays OFF until `enabled` is true AND the price and Telebirr number are filled in, so the
// site never shows an unlock screen with blanks.
import { COURSES, courseOfModule } from './curriculum';

export const PRO = {
  enabled: false,
  priceBirr: null, // e.g. 300
  period: 'semester', // shown as "per semester"
  telebirrNumber: '', // the number learners send money to, e.g. '09xx xxx xxx'
  telebirrName: '', // the name Telebirr shows for that number, so payers can double-check
  contact: '', // where to send the receipt: a Telegram @handle, a phone number or an email
  contactUrl: '', // optional link for the contact, e.g. 'https://t.me/yourhandle'
  // How many modules at the start of each course are free. A course not listed here is fully free.
  freeModules: { python: 3, java: 3, further: 0, 'java-further': 0, ai: 0 },
};

export const paywallActive = () => PRO.enabled && !!PRO.priceBirr && !!PRO.telebirrNumber && !!PRO.contact;

// Pro is { pro: true } in app_metadata, optionally with pro_until (an ISO date) for a semester pass.
export function isProUser(user) {
  const meta = user?.app_metadata;
  if (meta?.admin === true) return true;
  if (!meta?.pro) return false;
  if (!meta.pro_until) return true;
  const until = new Date(meta.pro_until);
  return Number.isNaN(until.getTime()) || until.getTime() >= Date.now();
}

// Admin (the site owner): { admin: true } in app_metadata, set by hand in Supabase. Opens every lock and skips task checks.
export const isAdmin = (user) => user?.app_metadata?.admin === true;

export function proUntil(user) {
  const raw = user?.app_metadata?.pro_until;
  if (!raw) return null;
  const d = new Date(raw);
  return Number.isNaN(d.getTime()) ? null : d;
}

// Position of a module within its course (0 = the course's first module).
function moduleIndexInCourse(moduleId) {
  const course = courseOfModule(moduleId);
  if (!course) return { course: null, index: -1 };
  const ids = course.sections.flatMap((s) => s.modules.map((m) => m.id));
  return { course, index: ids.indexOf(moduleId) };
}

// Does this piece of content need Pro? Track finals always do; modules do once past the free ones.
export function needsPro(moduleId, { isFinal = false } = {}) {
  if (!paywallActive()) return false;
  if (isFinal) return true;
  const { course, index } = moduleIndexInCourse(moduleId);
  if (!course || index < 0) return false;
  const free = PRO.freeModules[course.slug];
  if (free === undefined) return false;
  return index >= free;
}

export const lockedFor = (user, moduleId, opts) => needsPro(moduleId, opts) && !isProUser(user);

// Courses that have any paid content, for the pricing page.
export const paidCourses = () => COURSES.filter((c) => PRO.freeModules[c.slug] !== undefined);
