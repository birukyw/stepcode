// CodeTemar Pro: which content is free, and how a learner unlocks the rest.
//
// Payment is manual for now: a learner sends money by Telebirr, then sends the receipt number and the
// email of their CodeTemar account. You check the payment on your own phone and mark the account Pro in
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
  // Freemium: the first modules of every track are free; later modules and every track final need Pro.
  freePerTrack: 2,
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

// Position of a module within its track (0 = the track's first module).
function moduleIndexInTrack(moduleId) {
  const course = courseOfModule(moduleId);
  const section = course?.sections.find((s) => s.modules.some((m) => m.id === moduleId));
  return section ? section.modules.findIndex((m) => m.id === moduleId) : -1;
}

// Is this module part of the paid tier (shown with a Pro tag)? Track finals always are.
export function isProContent(moduleId, { isFinal = false } = {}) {
  if (isFinal) return true;
  const index = moduleIndexInTrack(moduleId);
  return index >= PRO.freePerTrack;
}

// Does this piece of content need Pro right now? Only while the paywall is switched on.
export const needsPro = (moduleId, opts) => paywallActive() && isProContent(moduleId, opts);

export const lockedFor = (user, moduleId, opts) => needsPro(moduleId, opts) && !isProUser(user);

// Courses that have any paid content, for the pricing page.
export const paidCourses = () => COURSES.filter((c) => c.sections.some((sec) => sec.modules.length > PRO.freePerTrack || sec.final));
