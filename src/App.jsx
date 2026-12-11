import { migrateProgress } from './data/progressKeys';
import { useState, useEffect, useRef, createContext, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Companion from './components/Companion';
import { SettingsProvider } from './components/Settings';
import { recordActivity } from './utils/activity';
import ProPage from './pages/ProPage';
import ProGate from './components/ProGate';
import NotFound from './pages/NotFound';
import Footer from './components/Footer';

// Only the home page is in the first download. Every other page (and the code editor it brings) loads
// when it is first opened, so phones on slow connections see the site quickly.
const CoursePage = lazy(() => import('./pages/CoursePage'));
const LessonPage = lazy(() => import('./pages/LessonPage'));
const QuizPage = lazy(() => import('./pages/QuizPage'));
const Login = lazy(() => import('./pages/Login'));
const PuzzlesPage = lazy(() => import('./pages/PuzzlesPage'));
const PrivacyPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.TermsPage })));
const ContactPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.ContactPage })));
import { useAuth } from './components/AuthProvider';
import { readLocal, writeLocal, clearLocal, mergeData, loadCloud, saveCloud } from './utils/cloudSync';

export const AppContext = createContext();

export default function App() {
  const location = useLocation();

  // Simple local progress tracking
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem('stepcode_progress');
      return saved ? migrateProgress(JSON.parse(saved)) : {};
    } catch {
      return {};
    }
  });

  const completeLesson = (itemId) => {
    recordActivity();
    setProgress((prev) => {
      const updated = { ...prev, [itemId]: true };
      try {
        localStorage.setItem('stepcode_progress', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  // Accounts: when someone logs in, combine this device's progress with their saved progress, then keep
  // the account up to date. Guests are unaffected.
  const { user } = useAuth();
  const syncedFor = useRef(null);
  const hadUser = useRef(false);
  const [syncError, setSyncError] = useState(false);

  useEffect(() => {
    if (!user) {
      if (hadUser.current) { clearLocal(); setProgress({}); }   // signed out: leave nothing behind on this device
      hadUser.current = false;
      syncedFor.current = null;
      return undefined;
    }
    hadUser.current = true;
    let cancelled = false;
    (async () => {
      try {
        const cloud = await loadCloud(user.id);
        if (cancelled) return;
        const merged = mergeData(readLocal(), cloud);
        writeLocal(merged);
        setProgress(merged.progress);
        await saveCloud(user.id, merged);
        if (!cancelled) { syncedFor.current = user.id; setSyncError(false); }
      } catch {
        if (!cancelled) setSyncError(true);
      }
    })();
    return () => { cancelled = true; };
  }, [user?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!user || syncedFor.current !== user.id) return undefined;
    const t = setTimeout(() => {
      saveCloud(user.id, readLocal()).then(() => setSyncError(false)).catch(() => setSyncError(true));
    }, 800);
    return () => clearTimeout(t);
  }, [progress, user]);

  const isLessonPage = location.pathname.startsWith('/lesson/') || location.pathname.startsWith('/project/') || location.pathname.startsWith('/final/');

  return (
    <SettingsProvider>
    <AppContext.Provider value={{ progress, completeLesson, syncError }}>
      <div className="app-shell">
        {/* Render top navbar on catalog and track pages */}
        {!isLessonPage && <Navbar />}

        <Suspense fallback={<main className="page-loading" aria-busy="true"><span className="page-loading__dot" /></main>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/python" element={<CoursePage slug="python" />} />
          <Route path="/further" element={<CoursePage slug="further" />} />
          <Route path="/java" element={<CoursePage slug="java" />} />
          <Route path="/java-further" element={<CoursePage slug="java-further" />} />
          <Route path="/web-further" element={<CoursePage slug="web-further" />} />
          <Route path="/ai" element={<CoursePage slug="ai" />} />
          <Route path="/web" element={<CoursePage slug="web" />} />
          <Route path="/lesson/:moduleId/:lessonIndex" element={<ProGate kind="lesson"><LessonPage /></ProGate>} />
          <Route path="/project/:moduleId" element={<ProGate kind="project"><LessonPage /></ProGate>} />
          <Route path="/final/:trackId" element={<ProGate kind="final"><LessonPage /></ProGate>} />
          <Route path="/quiz/:moduleId" element={<ProGate kind="quiz"><QuizPage /></ProGate>} />
          <Route path="/puzzles" element={<PuzzlesPage />} />
          <Route path="/pro" element={<ProPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
        {!isLessonPage && <Footer />}
        <Companion />
      </div>
    </AppContext.Provider>
    </SettingsProvider>
  );
}
