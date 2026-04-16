import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, CalendarDays, Activity, Menu, X, Apple, BookOpen } from 'lucide-react';
import { DatabaseProvider } from './context/DatabaseContext';

import Dashboard from './components/Dashboard';
import PatientDirectory from './components/PatientDirectory';
import Agenda from './components/Agenda';
import PatientRecord from './components/PatientRecord';
import NutritionalPlans from './components/NutritionalPlans';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <DatabaseProvider>
      <Router>
        <div className="layout-container">
          
          {/* Mobile Topbar */}
          <header className="mobile-topbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div className="logo-typography" style={{ fontSize: '1.4rem' }}>
                <span className="t1">CF</span>
              </div>
              <span className="brand-text" style={{ fontSize: '0.9rem', marginTop: 0, fontWeight: 700, color: 'var(--cyan-primary)' }}>CARPERfit</span>
            </div>
            <button className="menu-toggle-btn" onClick={toggleMenu}>
              <Menu size={28} />
            </button>
          </header>

          {/* Sidebar overlay for mobile */}
          <div 
            className={`sidebar-overlay ${isMobileMenuOpen ? 'open' : ''}`} 
            onClick={closeMenu}
          />

          {/* Sidebar */}
          <aside className={`sidebar ${isMobileMenuOpen ? 'open' : ''}`}>
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '0 16px', marginBottom: '-16px' }}>
              <button className="menu-toggle-btn" onClick={closeMenu} style={{ display: window.innerWidth < 768 ? 'block' : 'none' }}>
                 <X size={24} />
              </button>
            </div>

            <div className="sidebar-brand">
              <div className="logo-typography">
                <span className="t1">CARPER</span><span className="t2">fit</span>
              </div>
              <div className="brand-text">Nutritional Assistance</div>
            </div>
            
            <nav className="sidebar-nav">
              <NavLink to="/" onClick={closeMenu} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                <LayoutDashboard size={20} />
                Resumen
              </NavLink>
              <NavLink to="/pacientes" onClick={closeMenu} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                <Users size={20} />
                Directorio
              </NavLink>
              <NavLink to="/agenda" onClick={closeMenu} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                <CalendarDays size={20} />
                Control de Citas
              </NavLink>
              <NavLink to="/planes" onClick={closeMenu} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                <Apple size={20} />
                Planes Nutricionales
              </NavLink>
              <NavLink to="/progreso/:id" onClick={closeMenu} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} style={{display: 'none'}}>
                <Activity size={20} />
                Expediente
              </NavLink>
              
              <div className="nav-item" style={{ marginTop: 'auto', opacity: 0.5 }}>
                <BookOpen size={20} />
                Recursos
              </div>
            </nav>
          </aside>

          {/* Main Content Area */}
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/pacientes" element={<PatientDirectory />} />
              <Route path="/agenda" element={<Agenda />} />
              <Route path="/planes" element={<NutritionalPlans />} />
              <Route path="/progreso/:id" element={<PatientRecord />} />
            </Routes>
          </main>
        </div>
      </Router>
    </DatabaseProvider>
  );
}

export default App;
