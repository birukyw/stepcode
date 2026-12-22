import { useEffect, useState } from 'react';
import manifest from './manifest.json';

// Lesson text is big (every lesson of every course), so it is NOT in the main bundle. Each module's
// content (lessons, quiz, project) is its own chunk, downloaded only when one of its pages opens.
// What exists (for course pages, progress and Next/Back) comes from manifest.json, written by
// tools/build-manifest.mjs before every build. Each module file exports { lessons, quiz, project }.
const MODULES = {
  'm1-1': () => import('./m1-1/index.js'),
  'm1-2': () => import('./m1-2/index.js'),
  'm1-3': () => import('./m1-3/index.js'),
  'm1-4': () => import('./m1-4/index.js'),
  'm1-5': () => import('./m1-5/index.js'),
  'm1-6': () => import('./m1-6/index.js'),
  'm1-7': () => import('./m1-7/index.js'),
  'm2-1': () => import('./m2-1/index.js'),
  'm2-2': () => import('./m2-2/index.js'),
  'm2-3': () => import('./m2-3/index.js'),
  'm2-4': () => import('./m2-4/index.js'),
  'm2-5': () => import('./m2-5/index.js'),
  'm2-6': () => import('./m2-6/index.js'),
  'm3-1': () => import('./m3-1/index.js'),
  'm3-2': () => import('./m3-2/index.js'),
  'm3-3': () => import('./m3-3/index.js'),
  'm3-4': () => import('./m3-4/index.js'),
  'm3-5': () => import('./m3-5/index.js'),
  'j1-1': () => import('./j1-1/index.js'),
  'j1-2': () => import('./j1-2/index.js'),
  'j1-3': () => import('./j1-3/index.js'),
  'j1-4': () => import('./j1-4/index.js'),
  'j1-5': () => import('./j1-5/index.js'),
  'j1-6': () => import('./j1-6/index.js'),
  'j1-7': () => import('./j1-7/index.js'),
  'j1-8': () => import('./j1-8/index.js'),
  'w1-1': () => import('./w1-1/index.js'),
  'w1-2': () => import('./w1-2/index.js'),
  'w1-3': () => import('./w1-3/index.js'),
  'w1-4': () => import('./w1-4/index.js'),
  'w1-5': () => import('./w1-5/index.js'),
  'w2-1': () => import('./w2-1/index.js'),
  'w2-2': () => import('./w2-2/index.js'),
  'w2-3': () => import('./w2-3/index.js'),
  'w2-4': () => import('./w2-4/index.js'),
  'w2-5': () => import('./w2-5/index.js'),
  'w2-6': () => import('./w2-6/index.js'),
  'w3-1': () => import('./w3-1/index.js'),
  'w3-2': () => import('./w3-2/index.js'),
  'w3-3': () => import('./w3-3/index.js'),
};

// Track final projects, by the folder that holds them. Tracks without one appear locked.
const FINALS = { 'track-1': 'final-1', 'track-2': 'final-2', 'track-3': 'final-3', 'java-track-1': 'final-j1', 'web-track-1': 'final-w1', 'web-track-2': 'final-w2' };
const FINAL_LOADERS = {
  'final-1': () => import('./final-1/index.js'),
  'final-2': () => import('./final-2/index.js'),
  'final-3': () => import('./final-3/index.js'),
  'final-j1': () => import('./final-j1/index.js'),
  'final-w1': () => import('./final-w1/index.js'),
  'final-w2': () => import('./final-w2/index.js'),
};

const WRITTEN = new Set(manifest.lessons);

/** Is this lesson written? (No download needed.) */
export const lessonWritten = (lessonId) => WRITTEN.has(lessonId);
/** { quiz: bool, project: title | null } for a module, or null if it has no content yet. */
export const moduleInfo = (moduleId) => manifest.modules[moduleId] || null;
/** { title, moduleId } for a track's final project, or null. */
export const finalInfo = (trackId) => manifest.finals[trackId] || null;

let withEngagement = (id, body) => body;
const loaded = {};
const pending = {};
const keyFor = (moduleId, trackId) => (trackId ? `final:${trackId}` : moduleId);

/** Download one module (or a track final). Resolves to its content, or null if there is none. */
export function loadContent(moduleId, trackId) {
  const key = keyFor(moduleId, trackId);
  if (key in loaded) return Promise.resolve(loaded[key]);
  const loader = trackId ? FINAL_LOADERS[FINALS[trackId]] : MODULES[moduleId];
  if (!loader) return Promise.resolve(null);
  // The Challenge hooks and quick checks (engage.js) come along with the first lesson download.
  pending[key] = pending[key] || Promise.all([loader(), import('./engage.js')]).then(([m, e]) => {
    withEngagement = e.withEngagement;
    loaded[key] = m.default;
    return m.default;
  });
  return pending[key];
}

/** React hook: the module's (or final's) content once downloaded. undefined while loading, null if none. */
export function useContent(moduleId, trackId) {
  const key = keyFor(moduleId, trackId);
  const [state, setState] = useState(() => (key in loaded ? { key, value: loaded[key] } : { key, value: undefined }));
  useEffect(() => {
    let alive = true;
    loadContent(moduleId, trackId).then((value) => { if (alive) setState({ key, value }); })
      .catch(() => { if (alive) setState({ key, value: null }); });
    return () => { alive = false; };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  if (state.key !== key) return key in loaded ? loaded[key] : undefined;
  return state.value;
}

/** A lesson from already-downloaded module content, with its hook, quick check and TRY THIS in place. */
export function lessonFrom(content, lessonId) {
  const l = content?.lessons?.[lessonId];
  return l ? { ...l, body: withEngagement(lessonId, l.body) } : null;
}
