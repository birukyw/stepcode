import { withEngagement } from './engage.js';
import m1_1 from './m1-1/index.js';
import m1_2 from './m1-2/index.js';
import m1_3 from './m1-3/index.js';
import m1_4 from './m1-4/index.js';
import m1_5 from './m1-5/index.js';
import m1_6 from './m1-6/index.js';
import m1_7 from './m1-7/index.js';
import m2_1 from './m2-1/index.js';
import m2_2 from './m2-2/index.js';
import m2_3 from './m2-3/index.js';
import m2_4 from './m2-4/index.js';
import m2_5 from './m2-5/index.js';
import m2_6 from './m2-6/index.js';
import m3_1 from './m3-1/index.js';
import m3_2 from './m3-2/index.js';
import m3_3 from './m3-3/index.js';
import m3_4 from './m3-4/index.js';
import m3_5 from './m3-5/index.js';
import j1_1 from './j1-1/index.js';
import j1_2 from './j1-2/index.js';
import j1_3 from './j1-3/index.js';
import j1_4 from './j1-4/index.js';
import j1_5 from './j1-5/index.js';
import j1_6 from './j1-6/index.js';
import j1_7 from './j1-7/index.js';
import j1_8 from './j1-8/index.js';
import final1 from './final-1/index.js';
import final2 from './final-2/index.js';
import final3 from './final-3/index.js';
import { PUZZLES } from '../../components/interactive/registry';
import finalJ1 from './final-j1/index.js';

// Each module file exports { lessons: { [lessonId]: {...} }, quiz, project }.
const MODULES = { 'm1-1': m1_1, 'm1-2': m1_2, 'm1-3': m1_3, 'm1-4': m1_4, 'm1-5': m1_5, 'm1-6': m1_6, 'm1-7': m1_7, 'm2-1': m2_1, 'm2-2': m2_2, 'm2-3': m2_3, 'm2-4': m2_4, 'm2-5': m2_5, 'm2-6': m2_6, 'm3-1': m3_1, 'm3-2': m3_2, 'm3-3': m3_3, 'm3-4': m3_4, 'm3-5': m3_5, 'j1-1': j1_1, 'j1-2': j1_2, 'j1-3': j1_3, 'j1-4': j1_4, 'j1-5': j1_5, 'j1-6': j1_6, 'j1-7': j1_7, 'j1-8': j1_8 };


// Make sure a lesson's interactive puzzle shows up somewhere in its text.
function withPuzzle(lessonId, body) {
  // Lessons place their puzzle inside the text with a ```puzzle fence. This fallback only runs for a
  // puzzle that has not been placed yet: it goes at the end of the lesson's second section.
  const p = PUZZLES[lessonId];
  if (!p || body.includes('```puzzle')) return body;
  const block = `Think of it like this:\n\n\`\`\`puzzle\n${lessonId}\n\`\`\`\n\n`;
  const heads = [];
  let fence = false;
  let pos = 0;
  body.split('\n').forEach((line) => {
    if (line.startsWith('```')) fence = !fence;
    if (!fence && /^## /.test(line)) heads.push(pos);
    pos += line.length + 1;
  });
  const at = heads.length >= 3 ? heads[2] : body.length;
  return body.slice(0, at) + block + body.slice(at);
}

export const getModuleContent = (moduleId) => MODULES[moduleId] || null;

export const getLessonContent = (lessonId) => {
  for (const mod of Object.values(MODULES)) {
    const l = mod.lessons[lessonId];
    if (l) return { ...l, body: withPuzzle(lessonId, withEngagement(lessonId, l.body)) };
  }
  return null;
};

// Track final projects. Tracks without content yet appear locked on the course page.
const FINALS = { 'track-1': final1, 'track-2': final2, 'track-3': final3, 'java-track-1': finalJ1 };
export const getTrackFinal = (trackId) => FINALS[trackId] || null;
