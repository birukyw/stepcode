import { useParams } from 'react-router-dom';
import { useAuth } from './AuthProvider';
import { getModule, courseOfModule } from '../data/curriculum';
import { finalInfo, moduleInfo } from '../content/lessons';
import { lockedFor } from '../data/plans';
import ProPage from '../pages/ProPage';

// Wraps the lesson, quiz, project and final routes. Free content (and everything, while the paywall is
// off) renders as usual; Pro content shows the unlock page instead. While auth is still loading, the
// content waits too, so a Pro learner never sees the lock screen flash.
export default function ProGate({ kind, children }) {
  const params = useParams();
  const { user, loading } = useAuth();

  const finalDef = kind === 'final' ? finalInfo(params.trackId) : null;
  const moduleId = finalDef ? finalDef.moduleId : params.moduleId;
  const locked = lockedFor(user, moduleId, { isFinal: kind === 'final' });
  if (!locked) return children;
  if (loading) return <main className="pro pro--wait" aria-busy="true" />;

  const mod = getModule(moduleId);
  const course = courseOfModule(moduleId);
  let title = mod?.title || 'This lesson';
  if (kind === 'final') title = finalDef?.title || 'The final project';
  else if (kind === 'lesson') title = mod?.lessons?.[parseInt(params.lessonIndex, 10)]?.title || title;
  else if (kind === 'project') title = moduleInfo(moduleId)?.project || title;
  else if (kind === 'quiz') title = `${mod?.title || 'Module'} quiz`;

  return <ProPage lockedTitle={title} backTo={course ? course.path : '/'} />;
}
