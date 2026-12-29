import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Teams from './pages/Teams.jsx';
import TeamPage from './pages/TeamPage.jsx';
import Leadership from './pages/Leadership.jsx';
import Achievements from './pages/Achievements.jsx';
import Join from './pages/Join.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';
import { useLang } from './i18n.jsx';

export default function App() {
  const { pathname } = useLocation();
  const { t } = useLang();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <MotionConfig reducedMotion="user">
      <button className="skip" onClick={() => document.getElementById('main').focus()}>{t('skip')}</button>
      <Header />
      <motion.main id="main" tabIndex={-1} key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/teams/:teamId" element={<TeamPage />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/join" element={<Join />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.main>
      <Footer />
    </MotionConfig>
  );
}
