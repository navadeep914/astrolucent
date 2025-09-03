import React from 'react';
import { NavLink } from 'react-router-dom';
import { Stethoscope } from 'lucide-react';
import './Navbar.css'; // Import the new CSS file

const Navbar = () => {
  // The NavLink component automatically adds an "active" class
  // to the link that matches the current URL.
  const linkClass = ({ isActive }) => isActive ? 'nav-link active' : 'nav-link';

  return (
    <header className="navbar">
      <div className="navbar-container">
        <NavLink to="/" className="navbar-logo">
          <Stethoscope className="logo-icon" />
          <span className="logo-text">HandsDocAI</span>
        </NavLink>
        <nav className="nav-links">
          <NavLink to="/symptoms" className={linkClass}>Symptoms</NavLink>
          <NavLink to="/upload" className={linkClass}>Upload</NavLink>
          <NavLink to="/wellness" className={linkClass}>Dashboard</NavLink>
          <NavLink to="/login" className={linkClass}>Login</NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;