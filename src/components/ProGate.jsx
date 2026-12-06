import { useParams } from 'react-router-dom';
import { useAuth } from './AuthProvider';
import { getModule, courseOfModule } from '../data/curriculum';
import { getTrackFinal, getModuleContent } from '../content/lessons';
import { lockedFor } from '../data/plans';
import ProPage from '../pages/ProPage';

// Wraps the lesson, quiz, project and final routes. Free content (and everything, while the paywall is
// off) renders as usual; Pro content shows the unlock page instead. While auth is still loading, the
// content waits too, so a Pro learner never sees the lock screen flash.
export default function ProGate({ kind, children }) {
  const params = useParams();
  const { user, loading } = useAuth();

  const finalDef = kind === 'final' ? getTrackFinal(params.trackId) : null;
  const moduleId = finalDef ? finalDef.moduleId : params.moduleId;
  const locked = lockedFor(user, moduleId, { isFinal: kind === 'final' });
  if (!locked) return children;
  if (loading) return <main className="pro pro--wait" aria-busy="true" />;

  const mod = getModule(moduleId);
  const course = courseOfModule(moduleId);
  let title = mod?.title || 'This lesson';
  if (kind === 'final') title = finalDef?.project?.title || 'The final project';
  else if (kind === 'lesson') title = mod?.lessons?.[parseInt(params.lessonIndex, 10)]?.title || title;
  else if (kind === 'project') title = getModuleContent(moduleId)?.project?.title || title;
  else if (kind === 'quiz') title = `${mod?.title || 'Module'} quiz`;

  return <ProPage lockedTitle={title} backTo={course ? course.path : '/'} />;
}
