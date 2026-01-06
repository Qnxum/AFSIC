import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import OrganisationalDevelopment from './pages/OrganisationalDevelopment';
import TeamBuilding from './pages/TeamBuilding';
import StrategyImplementation from './pages/StrategyImplementation';
import EventsManagement from './pages/EventsManagement';
import Impact from './pages/Impact';
import Contact from './pages/Contact';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen transition-all duration-300" style={{
          background: 'var(--bg-primary, #f8fafc)'
        }}>
          <Navigation />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/organisational-development" element={<OrganisationalDevelopment />} />
              <Route path="/services/team-building" element={<TeamBuilding />} />
              <Route path="/services/strategy-implementation" element={<StrategyImplementation />} />
              <Route path="/services/events-management" element={<EventsManagement />} />
              <Route path="/impact" element={<Impact />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;