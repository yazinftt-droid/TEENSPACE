import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LoadingScreen from './components/layout/LoadingScreen';
import BackToTop from './components/layout/BackToTop';
import FloatingContactBtn from './components/ui/FloatingContactBtn';
import Landing from './pages/Landing';
import Register from './pages/Register';
import Admin from './pages/Admin';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const location = useLocation();

  // Scroll to top on page navigation or anchor scroll
  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  // Handle HTML document theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  const handleLoadingComplete = () => {
    setLoading(false);
  };

  // Hide Navbar/Footer on Admin dashboard
  const isAdmin = location.pathname.startsWith('/admin');

  if (loading) {
    return <LoadingScreen onComplete={handleLoadingComplete} />;
  }

  return (
    <div className={`app-wrapper ${darkMode ? 'dark-theme' : 'light-theme'}`}>
      {!isAdmin && <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />}
      
      <main className="app-main-content">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>

      {!isAdmin && <Footer />}
      
      {!isAdmin && <BackToTop />}
      {!isAdmin && <FloatingContactBtn />}
    </div>
  );
}
