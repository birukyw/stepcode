import { lessonKey } from '../data/progressKeys';
import { useContext, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCourse, getModule, COURSES, trackIndex } from '../data/curriculum';
import { lessonWritten, moduleInfo, finalInfo } from '../content/lessons';
import { courseStats, moduleReady } from '../data/availability';
import { lockedFor } from '../data/plans';
import { useAuth } from '../components/AuthProvider';
import { buildSequence } from '../data/flow';
import { blockerOf, satisfied } from '../data/locks';
import { isAdmin } from '../data/plans';
import { xpSummary, XP, XP_PER_LEVEL } from '../data/xp';
import { getStreak } from '../utils/activity';
import { AppContext } from '../App';
import Bit from '../components/art/Bit';
import LevelRing from '../components/LevelRing';
import Ambient from '../components/art/Ambient';
import { Icon } from '../components/art/Illustrations';
import useTitle from '../utils/useTitle';

const TRACK_ICONS = ['code', 'graph', 'layers', 'cpu'];

function FinalPanel({ section, progress, user }) {
  const fin = section.final;
  if (!fin) return null;
  const pro = lockedFor(user, null, { isFinal: true });
  const ready = !!finalInfo(fin.id);
  const done = !!progress[`${fin.id}-final`];
  return (
    <article className="cx-chapter cx-chapter--final is-open">
      <span className={`cx-chapter__num cx-chapter__num--trophy ${done ? 'is-done' : ''}`}><Icon name="trophy" size={20} /></span>
      <div className="cx-panel cx-panel--final">
        <div className="cx-final-card">
          <div>
            <p className="cx-final-card__kicker">Track final project · {XP.final} XP</p>
            <h3>{fin.title}</h3>
            <p>{fin.tagline}</p>
          </div>
          {ready ? (
            <Link to={`/final/${fin.id}`} className={`cx-rowbtn ${pro ? 'is-pro' : done ? 'is-done' : ''}`}>{pro ? <><Icon name="lock" size={13} /> Pro</> : done ? 'Review' : 'Open'}</Link>
          ) : (
            <span className="cx-rowbtn is-locked" aria-label="Coming soon">Soon</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function CoursePage({ slug = 'python' }) {
  const { progress } = useContext(AppContext);
  const { user, loading: authLoading } = useAuth();
  const course = getCourse(slug);
  useTitle(course?.title);
  const seq = useMemo(() => buildSequence(slug), [slug]);
  const xp = xpSummary(progress, seq);
  const total = xpSummary(progress, useMemo(() => buildSequence(), []));
  const stats = courseStats(course);
  const other = COURSES.find((c) => c.id !== course.id && c.language === course.language);
  const streak = getStreak();
  const nextUp = seq.find((e) => !satisfied(e, progress)) || seq[0];
  // Steps unlock in order (data/locks.js); admins see everything open.
  const lockedBy = (url) => {
    if (isAdmin(user) || authLoading) return null;
    const i = seq.findIndex((e) => e.url === url);
    return i < 0 ? null : blockerOf(seq, i, progress, (m) => getModule(m)?.sectionId);
  };
  const [open, setOpen] = useState(() => new Set(nextUp ? [nextUp.moduleId] : []));
  const toggle = (id) => setOpen((prev) => { const n = new Set(prev); if (n.has(id)) n.delete(id); else n.add(id); return n; });

  let chapter = 0;
  const bar = (done, total) => (total ? Math.round((done / total) * 100) : 0);

  return (
    <main className="cx cx-coursepage">
      <section className={`cx-course-hero cx-course-hero--${slug}`}>
        <div className="cx-course-hero__art" aria-hidden="true"><Ambient kind={course.language === 'java' ? 'java' : 'python'} /></div>
        <div className="cx-course-hero__copy">
          <span className="cx-pill cx-pill--glass">{stats.open ? course.level : 'Coming soon'}</span>
          <h1>{course.title}</h1>
          <p className="cx-course-hero__tag">{course.tagline}</p>
          <p>{course.description}</p>
          {nextUp && (
            <Link className="cx-btn cx-btn--lg" to={nextUp.url}>{xp.earned === 0 ? 'Start learning for free' : 'Continue learning'}</Link>
          )}
          <p className="cx-course-hero__meta">
            {stats.open ? (
              <>
                <span>{stats.lessons} lessons</span>
                <span>{stats.modules} modules</span>
                {stats.plannedModules > 0 && <span>{stats.plannedModules} more modules coming</span>}
              </>
            ) : (
              <span>Being written now. The outline below shows what is coming.</span>
            )}
          </p>
        </div>
      </section>

      <div className="cx-course-main">
        <div className="cx-chapters">
          {course.sections.map((section) => {
            const sIdx = trackIndex(section);
            return (
            <section key={section.id} className={`cx-track cx-track--${sIdx}`}>
              <header className="cx-track__head">
                <div>
                  <p className="cx-track__kicker">{section.level}</p>
                  <h2>{section.title}</h2>
                  <p>{section.subtitle}</p>
                </div>
                <span className="cx-track__art" aria-hidden="true"><Icon name={TRACK_ICONS[sIdx % 4]} size={64} /></span>
              </header>
              <div className="cx-timeline">
                {section.modules.map((mod) => {
                  chapter += 1;
                  const extra = moduleInfo(mod.id);
                  const items = [];
                  mod.lessons.forEach((l, i) => items.push({ kind: 'lesson', icon: 'book', id: l.id, title: l.title, url: `/lesson/${mod.id}/${i}`, ready: lessonWritten(l.id), done: !!progress[lessonKey(l.id)], label: `Lesson ${i + 1}` }));
                  items.push({ kind: 'quiz', icon: 'quiz', id: `${mod.id}-quiz`, title: 'Module quiz', url: `/quiz/${mod.id}`, ready: !!extra?.quiz, done: !!progress[`${mod.id}-quiz`], label: 'Quiz' });
                  items.push({ kind: 'project', icon: 'folder', id: `${mod.id}-project`, title: extra?.project || 'Module project', url: `/project/${mod.id}`, ready: !!extra?.project, done: !!progress[`${mod.id}-project`], label: 'Project' });
                  const pro = lockedFor(user, mod.id);
                  const doneCount = items.filter((x) => x.done).length;
                  const isOpen = open.has(mod.id);
                  const complete = doneCount === items.length;
                  return (
                    <article key={mod.id} className={`cx-chapter ${isOpen ? 'is-open' : ''}`}>
                      <span className={`cx-chapter__num ${complete ? 'is-done' : ''}`}>{complete ? <Icon name="check" size={18} /> : mod.id.replace(/^[a-z]+/, '').replace('-', '.')}</span>
                      <div className="cx-panel">
                        <button type="button" className="cx-panel__head" aria-expanded={isOpen} aria-controls={`panel-${mod.id}`} onClick={() => toggle(mod.id)}>
                          <span className="cx-panel__title">{mod.title}</span>
                          {!moduleReady(mod)
                            ? <span className="cx-soon-tag">Coming soon</span>
                            : pro
                              ? <span className="cx-pro-tag"><Icon name="lock" size={12} /> Pro</span>
                              : <span className="cx-panel__count">{doneCount}/{items.length}</span>}
                          <span className="cx-chev" aria-hidden="true" />
                        </button>
                        <div className="cx-panel__body" id={`panel-${mod.id}`}>
                          <div className="cx-panel__inner">
                            <ul className="cx-rows">
                              {items.map((it) => (
                                <li key={it.id} className={`cx-row ${it.done ? 'is-done' : ''} ${it.ready ? '' : 'is-locked'}`}>
                                  <span className={`cx-row__icon cx-row__icon--${it.kind}`}>{it.done ? <Icon name="check" size={15} /> : <Icon name={it.icon} size={15} />}</span>
                                  <span className="cx-row__main">
                                    <span className="cx-row__label">{it.label}</span>
                                    <span className="cx-row__title">{it.title}</span>
                                  </span>
                                  <span className="cx-row__xp">{it.ready ? `${XP[it.kind]} XP` : ''}</span>
                                  {it.ready ? (
                                    pro ? (
                                      <Link to={it.url} className="cx-rowbtn is-pro" aria-label={`${it.title}: part of CodeTemar Pro`}><Icon name="lock" size={13} /> Pro</Link>
                                    ) : lockedBy(it.url) ? (
                                      <Link to={it.url} className="cx-rowbtn is-locked" title={`Finish ${lockedBy(it.url).title} first`} aria-label={`${it.title}: locked. Finish ${lockedBy(it.url).title} first`}><Icon name="lock" size={13} /> Locked</Link>
                                    ) : (
                                      <Link to={it.url} className={`cx-rowbtn ${it.done ? 'is-done' : nextUp && it.url === nextUp.url ? 'is-start' : ''}`}>{it.done ? 'Review' : nextUp && it.url === nextUp.url ? (xp.earned === 0 ? 'Start' : 'Continue') : 'Open'}</Link>
                                    )
                                  ) : (
                                    <span className="cx-rowbtn is-locked" aria-label="Coming soon">Soon</span>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
                <FinalPanel section={section} progress={progress} user={user} />
              </div>
            </section>
            );
          })}
          {slug === 'python' && (
            <aside className="cx-next">
              <h3>Finished the foundations?</h3>
              <p>{other.title} continues from here with data structures and algorithms, real software systems and machine learning.</p>
              <Link to={other.path} className="cx-btn cx-btn--sm">Go to {other.title}</Link>
            </aside>
          )}
          {slug === 'java' && (
            <aside className="cx-next">
              <h3>Finished the foundations?</h3>
              <p>{other.title} continues from here with data structures and algorithms, written the Java way.</p>
              <Link to={other.path} className="cx-btn cx-btn--sm">Go to {other.title}</Link>
            </aside>
          )}
          {slug === 'java-further' && (
            <aside className="cx-next">
              <h3>New to Java?</h3>
              <p>These modules assume you can write classes, methods, loops and use ArrayList and HashMap. If not, start with {other.title}.</p>
              <Link to={other.path} className="cx-btn cx-btn--sm cx-btn--ghost">Open {other.title}</Link>
            </aside>
          )}
          {slug === 'web' && other && (
            <aside className="cx-next">
              <h3>Finished the basics?</h3>
              <p>{other.title} continues from here with modern JavaScript, React and servers.</p>
              <Link to={other.path} className="cx-btn cx-btn--sm">Go to {other.title}</Link>
            </aside>
          )}
          {slug === 'web-further' && (
            <aside className="cx-next">
              <h3>New to the web?</h3>
              <p>These tracks assume you can write HTML, style it with CSS and use JavaScript with the DOM. If not, start with {other.title}.</p>
              <Link to={other.path} className="cx-btn cx-btn--sm cx-btn--ghost">Open {other.title}</Link>
            </aside>
          )}
          {slug === 'ai' && (
            <aside className="cx-next">
              <h3>Before you start</h3>
              <p>This course uses Python throughout: functions, lists, dictionaries and loops should feel easy. If not, start with {other.title}.</p>
              <Link to={other.path} className="cx-btn cx-btn--sm cx-btn--ghost">Open {other.title}</Link>
            </aside>
          )}
          {slug === 'further' && (
            <aside className="cx-next">
              <h3>New to Python?</h3>
              <p>These tracks assume you are comfortable with variables, loops, functions, lists and dictionaries. If not, start with {other.title}.</p>
              <Link to={other.path} className="cx-btn cx-btn--sm cx-btn--ghost">Open {other.title}</Link>
            </aside>
          )}
        </div>

        <aside className="cx-side">
          <div className="cx-panel cx-card-side cx-me-card">
            <div className="cx-me">
              <span className="cx-me__avatar"><Bit mood="happy" size={44} /></span>
              <div>
                <p className="cx-me__name">Your progress</p>
                <p className="cx-me__lv">Level {total.level}</p>
              </div>
              <LevelRing level={total.level} pct={total.intoLevel} size={52} stroke={5} className="cx-me__ring" />
            </div>
            <div className="cx-me__stats">
              <span><Icon name="flame" size={17} /><b>{streak}</b> day streak</span>
              <span><Icon name="bolt" size={17} /><b>{total.earned}</b> XP</span>
            </div>
            <p className="cx-meter__label">{XP_PER_LEVEL - total.intoLevel} XP to level {total.level + 1}</p>
          </div>

          <div className="cx-panel cx-card-side">
            <h3>{course.title} progress</h3>
            {[['Lessons completed', 'lesson', 'book'], ['Quizzes done', 'quiz', 'quiz'], ['Projects completed', 'project', 'folder']].map(([label, key, icon]) => (
              <div className="cx-stat" key={key}>
                <span className={`cx-stat__icon cx-stat__icon--${key}`}><Icon name={icon} size={17} /></span>
                <div className="cx-stat__main">
                  <p><span>{label}</span><b>{xp.counts[key].done} / {xp.counts[key].total}</b></p>
                  <div className="cx-meter cx-meter--sm"><i style={{ width: `${bar(xp.counts[key].done, xp.counts[key].total)}%` }} /></div>
                </div>
              </div>
            ))}
            <p className="cx-note">Lessons are worth {XP.lesson} XP, quizzes {XP.quiz}, projects {XP.project} and final projects {XP.final}.</p>
          </div>
        </aside>
      </div>
    </main>
  );
}
