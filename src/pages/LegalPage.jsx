import { Link } from 'react-router-dom';
import useTitle from '../utils/useTitle';
import { SITE, hasContact } from '../data/site';
import { PRO, paywallActive } from '../data/plans';

function ContactLine() {
  if (!hasContact()) return <>the contact details on this site</>;
  return (
    <>
      {SITE.contactEmail && <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>}
      {SITE.contactEmail && SITE.contactTelegram && ' or '}
      {SITE.contactTelegram && <a href={`https://t.me/${SITE.contactTelegram}`} target="_blank" rel="noreferrer">@{SITE.contactTelegram} on Telegram</a>}
    </>
  );
}

function Shell({ title, children }) {
  useTitle(title);
  return (
    <main className="legal">
      <p className="legal__kicker">CodeTemar</p>
      <h1>{title}</h1>
      {children}
    </main>
  );
}

export function PrivacyPage() {
  return (
    <Shell title="Privacy">
      <p className="legal__updated">Last updated {SITE.updated}</p>
      <p className="legal__lede">The short version: CodeTemar keeps only what it needs to save your progress, never sells anything about you, and shows no ads.</p>

      <h2>What we store</h2>
      <ul>
        <li><strong>Without an account:</strong> your progress (XP, finished lessons, your streak) and your settings are saved in your own browser only. We never see them.</li>
        <li><strong>With an account:</strong> your email address and your progress are stored with Supabase, our account provider, so you can continue on any device. Supabase stores your password only as a one-way hash, so nobody, including us, can read it.</li>
        <li><strong>CodeTemar Pro:</strong> if you buy a pass, we keep a record of your account email, the amount, the telebirr transaction number you send us and the date your pass ends. We use it only to activate your pass and to answer questions about it.</li>
      </ul>

      <h2>The code you write</h2>
      <p>Python runs entirely inside your browser: it never leaves your device. Java needs a server, so when you press Run or Check in a Java lesson, your code is sent to our code runner, run once, and deleted immediately. We do not keep or read it.</p>

      <h2>Services we use</h2>
      <ul>
        <li><strong>Vercel</strong> hosts the website.</li>
        <li><strong>Render</strong> hosts the Java code runner.</li>
        <li><strong>Supabase</strong> stores accounts and saved progress.</li>
        <li><strong>Google Fonts</strong> serves the site's fonts, so your browser contacts Google when a page loads.</li>
        <li><strong>jsDelivr</strong> delivers the Python engine (Pyodide) that runs your Python code in the browser.</li>
      </ul>
      <p>Like any website, these services see technical information such as your IP address when your browser talks to them.</p>

      <h2>Your choices</h2>
      <ul>
        <li>You can use every free lesson without an account.</li>
        <li>You can clear the progress saved in your browser by clearing this site's data in your browser settings.</li>
        <li>To delete your account and the progress saved with it, contact us at <ContactLine />, and we will delete it.</li>
      </ul>

      <h2>Changes</h2>
      <p>If this policy changes, we will update it here and change the date at the top.</p>
    </Shell>
  );
}

export function TermsPage() {
  const pro = paywallActive();
  return (
    <Shell title="Terms">
      <p className="legal__updated">Last updated {SITE.updated}</p>
      <p className="legal__lede">CodeTemar is a small, independent learning site. These terms are the ground rules for using it.</p>

      <h2>Using CodeTemar</h2>
      <ul>
        <li>The lessons are for your own learning. Please do not copy them to another website or sell them.</li>
        <li>Keep your account to yourself. If you have a Pro pass, it is for one person.</li>
        <li>Do not try to break, overload or misuse the code runner or the site.</li>
      </ul>

      <h2>CodeTemar Pro</h2>
      {pro ? (
        <ul>
          <li>A pass costs {PRO.priceBirr} birr and lasts one {PRO.period}, unless the page says otherwise when you pay.</li>
          <li>Payment is made by telebirr. We activate your pass by hand after checking the payment, usually within a day.</li>
          <li>The free modules stay free. When a pass ends, your progress and XP stay yours.</li>
          <li>If something goes wrong with a payment or a pass, contact us at <ContactLine /> and we will sort it out fairly.</li>
        </ul>
      ) : (
        <p>Every lesson is free during the launch period. If paid passes are introduced, their price and terms will be shown clearly before you pay.</p>
      )}

      <h2>The content</h2>
      <p>We work hard to make every lesson correct, and every code example on the site is tested. Still, CodeTemar is provided as it is, without guarantees: mistakes can slip through, and the site may sometimes be unavailable. If you spot a mistake, please tell us.</p>

      <h2>Changes</h2>
      <p>We may update these terms as CodeTemar grows. The date at the top shows the latest version. See also the <Link to="/privacy">privacy page</Link>.</p>
    </Shell>
  );
}

export function ContactPage() {
  return (
    <Shell title="Contact">
      <p className="legal__lede">Questions, a mistake in a lesson, help with a Pro pass, or just want to say hi? Reach us here.</p>
      {hasContact() ? (
        <ul className="legal__contact">
          {SITE.contactEmail && <li><span>Email</span><a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a></li>}
          {SITE.contactTelegram && <li><span>Telegram</span><a href={`https://t.me/${SITE.contactTelegram}`} target="_blank" rel="noreferrer">@{SITE.contactTelegram}</a></li>}
        </ul>
      ) : (
        <p>Contact details are coming soon.</p>
      )}
      <p>When you report a mistake, the lesson's name and what you expected to see help a lot.</p>
    </Shell>
  );
}
