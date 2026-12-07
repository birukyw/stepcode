import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../components/AuthProvider';
import { Icon } from '../components/art/Illustrations';
import Bit from '../components/art/Bit';
import { PRO, paywallActive, proUntil } from '../data/plans';
import useTitle from '../utils/useTitle';

const fmtDate = (d) => d.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });

function CopyChip({ text, label }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch { /* clipboard blocked: the text is still visible to select */ }
  };
  return (
    <button type="button" className="pro-copy" onClick={copy} aria-label={`Copy ${label}`}>
      <code>{text}</code>
      <span>{copied ? 'Copied' : 'Copy'}</span>
    </button>
  );
}

// The Pro page. Shown at /pro, and in place of any lesson, quiz or project that needs Pro (lockedTitle set).
export default function ProPage({ lockedTitle = null, backTo = null }) {
  const { user, isPro, refreshAccess, configured } = useAuth();
  const { pathname } = useLocation();
  const [checking, setChecking] = useState(false);
  const [checkMsg, setCheckMsg] = useState('');
  const active = paywallActive();
  const until = proUntil(user);
  useTitle(lockedTitle || 'StepCode Pro');

  const check = async () => {
    setChecking(true);
    setCheckMsg('');
    const ok = await refreshAccess();
    setChecking(false);
    setCheckMsg(ok ? 'You are Pro. Enjoy every lesson!' : 'Not active yet. Activation usually takes less than a day: try again a bit later.');
  };

  const contactLink = PRO.contactUrl
    ? <a href={PRO.contactUrl} target="_blank" rel="noreferrer">{PRO.contact}</a>
    : <strong>{PRO.contact}</strong>;

  return (
    <main className={`pro ${lockedTitle ? 'pro--locked' : ''}`}>
      {backTo && (
        <Link to={backTo} className="pro__back"><Icon name="arrow" size={16} /> Back to the course</Link>
      )}

      <header className="pro__head">
        <div className="pro__bit" aria-hidden="true"><Bit mood={isPro ? 'cheer' : lockedTitle ? 'wink' : 'happy'} size={72} /></div>
        {lockedTitle ? (
          <>
            <p className="pro__kicker"><Icon name="lock" size={14} /> Part of StepCode Pro</p>
            <h1>{lockedTitle}</h1>
            <p className="pro__lede">You have finished the free part of this course. Nice work getting here. Pro unlocks this and everything after it.</p>
          </>
        ) : (
          <>
            <p className="pro__kicker"><Icon name="star" size={14} /> StepCode Pro</p>
            <h1>Learn the whole thing, not just the start.</h1>
            <p className="pro__lede">The first modules of every beginner course are free, forever. Pro opens the rest: every module, the data structures and algorithms track, and the final projects.</p>
          </>
        )}
      </header>

      {!active && (
        <section className="pro__card pro__card--note">
          <h2>Everything is free right now</h2>
          <p>StepCode is in its launch period, so every lesson is open. Enjoy it, and tell a friend.</p>
          <Link className="cx-btn" to="/python">Start learning</Link>
        </section>
      )}

      {active && isPro && (
        <section className="pro__card pro__card--done">
          <h2><Icon name="check" size={20} /> You are Pro</h2>
          <p>{until ? `Your pass is active until ${fmtDate(until)}.` : 'Your pass is active.'} Every lesson, project and final is open.</p>
        </section>
      )}

      {active && !isPro && (
        <div className="pro__grid">
          <section className="pro__card pro__price">
            <p className="pro__label">Semester pass</p>
            <p className="pro__amount"><strong>{PRO.priceBirr}</strong> birr <span>per {PRO.period}</span></p>
            <ul className="pro__list">
              <li><Icon name="check" size={16} /> Every module of Learn Python and Learn Java</li>
              <li><Icon name="check" size={16} /> Speak Python: data structures, algorithms and beyond</li>
              <li><Icon name="check" size={16} /> Track final projects, with automatic checks</li>
              <li><Icon name="check" size={16} /> New modules as they are written</li>
            </ul>
            <p className="pro__small">The free modules stay free. Your progress carries over.</p>
          </section>

          <section className="pro__card pro__steps">
            <h2>How to unlock</h2>
            {!user ? (
              <>
                <p>First, create a free account, so we know which account to unlock.</p>
                <Link className="cx-btn" to={`/login?mode=signup&next=${encodeURIComponent(pathname)}`}>Create a free account</Link>
                {configured && <p className="pro__small">Already have one? <Link to={`/login?next=${encodeURIComponent(pathname)}`}>Log in</Link></p>}
              </>
            ) : (
              <ol>
                <li>
                  <span className="pro__step">1</span>
                  <div>
                    <strong>Send {PRO.priceBirr} birr with telebirr</strong>
                    <p>Open telebirr, choose Send Money, and send to:</p>
                    <CopyChip text={PRO.telebirrNumber} label="the telebirr number" />
                    {PRO.telebirrName && <p className="pro__small">The name shown should be <strong>{PRO.telebirrName}</strong>.</p>}
                  </div>
                </li>
                <li>
                  <span className="pro__step">2</span>
                  <div>
                    <strong>Send the receipt</strong>
                    <p>telebirr texts you a confirmation with a transaction number. Send that number and your StepCode email to {contactLink}.</p>
                    <CopyChip text={user.email} label="your email" />
                  </div>
                </li>
                <li>
                  <span className="pro__step">3</span>
                  <div>
                    <strong>We switch you on</strong>
                    <p>We check the payment and activate your account, usually within a day. Then press the button below.</p>
                    <button type="button" className="cx-btn" onClick={check} disabled={checking}>{checking ? 'Checking...' : 'Check my access'}</button>
                    {checkMsg && <p className="pro__msg" role="status">{checkMsg}</p>}
                  </div>
                </li>
              </ol>
            )}
          </section>
        </div>
      )}

      {active && !isPro && (
        <section className="pro__faq">
          <h2>Questions</h2>
          <details>
            <summary>What stays free?</summary>
            <p>The first {PRO.freeModules.python} modules of Learn Python and the first {PRO.freeModules.java} of Learn Java, with their lessons, quizzes and projects. They stay free even after you pay.</p>
          </details>
          <details>
            <summary>How long does the pass last?</summary>
            <p>One {PRO.period}. Your progress and XP are yours to keep when it ends.</p>
          </details>
          <details>
            <summary>I paid but nothing changed</summary>
            <p>Activation is done by hand, usually within a day. If it has been longer, message {contactLink} with your transaction number again.</p>
          </details>
        </section>
      )}
    </main>
  );
}
