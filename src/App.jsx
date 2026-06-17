import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useState } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import Scanner from './pages/Scanner';
import Network from './pages/Network';
import Report from './pages/Report';
import Auth from './pages/Auth';
import { AnimatePresence, motion } from 'framer-motion';

function AppRoutes({ onLogout }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Dashboard onLogout={onLogout} /></PageTransition>} />
        <Route path="/scan" element={<PageTransition><Scanner /></PageTransition>} />
        <Route path="/network" element={<PageTransition><Network /></PageTransition>} />
        <Route path="/report" element={<PageTransition><Report /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

const PageTransition = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      style={{ height: '100%' }}
    >
      {children}
    </motion.div>
  );
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return <Auth onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <BrowserRouter>
      <div className="app-container">
        <div className="app-content">
          <AppRoutes onLogout={() => setIsAuthenticated(false)} />
        </div>
        <Navigation />
      </div>
    </BrowserRouter>
  );
}

export default App;
