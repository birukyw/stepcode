import { Link } from 'react-router-dom';
import Bit from './art/Bit';
import { SITE, hasContact } from '../data/site';
import { paywallActive } from '../data/plans';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="sitefoot">
      <div className="sitefoot__inner">
        <div className="sitefoot__brand">
          <Link to="/" className="sitefoot__logo" aria-label="StepCode home">
            <Bit mood="idle" size={26} />
            <span className="wordmark">StepCode</span>
          </Link>
          <p>Learn to code by writing code. Short lessons, a live editor, and a guide called Bit.</p>
        </div>
        <nav className="sitefoot__col" aria-label="Courses">
          <h2>Courses</h2>
          <Link to="/python">Learn Python</Link>
          <Link to="/java">Learn Java</Link>
          <Link to="/further">Speak Python</Link>
          <Link to="/java-further">Speak Java</Link>
          <Link to="/ai">AI &amp; Machine Learning</Link>
        </nav>
        <nav className="sitefoot__col" aria-label="StepCode">
          <h2>StepCode</h2>
          {paywallActive() && <Link to="/pro">StepCode Pro</Link>}
          {hasContact() && <Link to="/contact">Contact</Link>}
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </nav>
      </div>
      <p className="sitefoot__legal">© {year} {SITE.name}. Made for learners who are just getting started.</p>
    </footer>
  );
}
