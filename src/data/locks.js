// What a learner may open. Works on the flow sequence (data/flow.js buildSequence): lessons, quizzes,
// projects and finals in course order. Rules:
// - admins open everything;
// - anything already completed stays open;
// - module quizzes are always open (passing one tests out of the module);
// - the first item of each track is open;
// - otherwise the previous item of the same track must be satisfied.
// Testing out ('testout:<moduleId>') satisfies the module's lessons, quiz and project without completing them.

export const testoutKey = (moduleId) => `testout:${moduleId}`;

export function satisfied(item, progress) {
  if (!item) return true;
  if (progress[item.key]) return true;
  return ['lesson', 'quiz', 'project'].includes(item.kind) && !!progress[testoutKey(item.moduleId)];
}

// courseOf(moduleId) -> track (section) id; items of different tracks never block each other.
export function blockerOf(seq, i, progress, courseOf) {
  const item = seq[i];
  if (!item || progress[item.key] || item.kind === 'quiz') return null;
  const prev = seq[i - 1];
  if (!prev || courseOf(prev.moduleId) !== courseOf(item.moduleId)) return null;
  if (satisfied(prev, progress)) return null;
  // the first unsatisfied item before this one in the same course is what to do next
  let j = i - 1;
  while (j > 0 && courseOf(seq[j - 1].moduleId) === courseOf(item.moduleId) && !satisfied(seq[j - 1], progress)) j -= 1;
  return seq[j];
}

export function isOpen(seq, i, progress, courseOf, admin = false) {
  if (admin) return true;
  return blockerOf(seq, i, progress, courseOf) === null;
}
