import { Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import Navbar from './components/layout/Navbar';
import Home from './components/pages/Home';
import AllProjects from './components/pages/AllProjects';
import NotFound from './components/pages/NotFound';
import AsciiBackground from './components/layout/AsciiBackground';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-shell">
        <AsciiBackground />
        <Navbar />
        <main id="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<AllProjects />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <footer className="site-footer">
          <p>© {new Date().getFullYear()} Avishek Adhikary</p>
          <a href="/#hero">Back to top</a>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
