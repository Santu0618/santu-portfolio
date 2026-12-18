
import React, { useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import './Navbar.css';

const navigation = [
  {
    name: 'Home',
    path: '/',
    icon: (
      <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />
    ),
  },
  {
    name: 'About',
    path: '/about',
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
      </>
    ),
  },
  {
    name: 'Projects',
    path: '/projects',
    icon: (
      <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    ),
  },
  {
    name: 'Experience',
    path: '/experience',
    icon: (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
      </>
    ),
  },
  {
    name: 'Contact',
    path: '/contact',
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
  },
];

const Navbar = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      {/* Desktop and Mobile Top Header */}
      <nav className="navbar-header">
        <div className="navbar-container">

          <div className="desktop-nav-left">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
          </div>

          <NavLink to="/" className="navbar-brand">
            Kavala Sai Shyam Santhosh
          </NavLink>

          <div className="desktop-nav-right">
            <NavLink to="/projects">Projects</NavLink>
            <NavLink to="/experience">Experience</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </div>

        </div>
      </nav>

      {/* iPhone-style Floating Glass Navigation */}
      <nav
        className="mobile-glass-nav"
        aria-label="Mobile navigation"
      >
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `mobile-nav-item ${isActive ? 'active' : ''}`
            }
          >
            <span className="mobile-nav-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {item.icon}
              </svg>
            </span>

            <span className="mobile-nav-label">
              {item.name}
            </span>
          </NavLink>
        ))}
      </nav>
    </>
  );
};

export default Navbar;
