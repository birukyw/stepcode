import { Link, useLocation } from 'react-router-dom';
import Bit from '../components/art/Bit';
import useTitle from '../utils/useTitle';

export default function NotFound() {
  const { pathname } = useLocation();
  useTitle('Page not found');
  return (
    <main className="notfound">
      <Bit mood="sad" size={88} title="Bit, looking lost" />
      <p className="notfound__code">404</p>
      <h1>This page does not exist.</h1>
      <p className="notfound__text">
        Bit looked everywhere for <code>{pathname}</code> and came back empty-handed. The link may be old, or it may
        have a typo.
      </p>
      <div className="notfound__actions">
        <Link className="cx-btn" to="/">Go to the home page</Link>
        <Link className="cx-btn cx-btn--ghost" to="/python">Open Learn Python</Link>
      </div>
    </main>
  );
}
