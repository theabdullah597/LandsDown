import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null); // 'services' or null
  const [activeSubmenu, setActiveSubmenu] = useState(null); // 'construction', 'payroll', 'cleaning' or null
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setActiveSubmenu(null);
  }, [location]);

  // Add scroll class
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleDropdownHover = (menu) => {
    if (window.innerWidth > 992) {
      setActiveDropdown(menu);
    }
  };

  const handleDropdownLeave = () => {
    if (window.innerWidth > 992) {
      setActiveDropdown(null);
      setActiveSubmenu(null);
    }
  };

  const handleSubmenuHover = (submenu) => {
    if (window.innerWidth > 992) {
      setActiveSubmenu(submenu);
    }
  };

  const toggleMobileDropdown = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const toggleMobileSubmenu = (submenu, e) => {
    e.stopPropagation();
    setActiveSubmenu(activeSubmenu === submenu ? null : submenu);
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container container">
        <Link to="/" className="navbar-logo">
          <img src="/logo.png" alt="Landsdown Recruitment Logo" className="navbar-logo-img" />
        </Link>

        {/* Mobile Hamburger Toggle */}
        <button className={`nav-toggle ${mobileMenuOpen ? 'active' : ''}`} onClick={toggleMobileMenu} aria-label="Toggle menu">
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        {/* Navigation Menu */}
        <div className={`nav-menu-wrapper ${mobileMenuOpen ? 'active' : ''}`}>
          <ul className="nav-menu">
            <li className="nav-item">
              <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                About Us
              </NavLink>
            </li>

            {/* Services Dropdown */}
            <li
              className={`nav-item has-dropdown ${activeDropdown === 'services' ? 'dropdown-active' : ''}`}
              onMouseEnter={() => handleDropdownHover('services')}
              onMouseLeave={handleDropdownLeave}
            >
              <span className="nav-link dropdown-toggle" onClick={() => toggleMobileDropdown('services')}>
                Services <svg className="arrow-icon" width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>

              {/* Dropdown Menu */}
              <div className={`dropdown-menu ${activeDropdown === 'services' ? 'show' : ''}`}>
                <div className="dropdown-grid">

                  {/* Construction Column */}
                  <div
                    className={`dropdown-col ${activeSubmenu === 'construction' ? 'submenu-active' : ''}`}
                    onMouseEnter={() => handleSubmenuHover('construction')}
                  >
                    <div className="col-header" onClick={(e) => toggleMobileSubmenu('construction', e)}>
                      <Link to="/services/construction" className="col-title">Construction</Link>
                      <svg className="arrow-icon mobile-only" width="10" height="6" viewBox="0 0 10 6"><path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" /></svg>
                    </div>
                    <ul className={`submenu-list ${activeSubmenu === 'construction' ? 'show' : ''}`}>
                      <li><Link to="/services/construction/general-contracting">General Contracting</Link></li>
                      <li><Link to="/services/construction/consultant">Construction Consultant</Link></li>
                      <li><Link to="/services/construction/house-renovation">House Renovation</Link></li>
                      <li><Link to="/services/construction/metal-roofing">Metal Roofing</Link></li>
                    </ul>
                  </div>

                  {/* Payroll & HR Column */}
                  <div
                    className={`dropdown-col ${activeSubmenu === 'payroll' ? 'submenu-active' : ''}`}
                    onMouseEnter={() => handleSubmenuHover('payroll')}
                  >
                    <div className="col-header" onClick={(e) => toggleMobileSubmenu('payroll', e)}>
                      <Link to="/services/payroll-hr" className="col-title">Payroll & HR Solutions</Link>
                      <svg className="arrow-icon mobile-only" width="10" height="6" viewBox="0 0 10 6"><path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" /></svg>
                    </div>
                    <ul className={`submenu-list ${activeSubmenu === 'payroll' ? 'show' : ''}`}>
                      <li><Link to="/services/payroll-hr/services">Payroll Services</Link></li>
                      <li><Link to="/services/payroll-hr/accountants">Payroll & Accountants</Link></li>
                      <li><Link to="/services/payroll-hr/education">Payroll for Education</Link></li>
                    </ul>
                  </div>

                  {/* Cleaning Services Column */}
                  <div
                    className={`dropdown-col ${activeSubmenu === 'cleaning' ? 'submenu-active' : ''}`}
                    onMouseEnter={() => handleSubmenuHover('cleaning')}
                  >
                    <div className="col-header" onClick={(e) => toggleMobileSubmenu('cleaning', e)}>
                      <Link to="/services/cleaning" className="col-title">Cleaning Services</Link>
                      <svg className="arrow-icon mobile-only" width="10" height="6" viewBox="0 0 10 6"><path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" /></svg>
                    </div>
                    <ul className={`submenu-list ${activeSubmenu === 'cleaning' ? 'show' : ''}`}>
                      <li><Link to="/services/cleaning/window-cleaning">Window Cleaning</Link></li>
                      <li><Link to="/services/cleaning/deep-cleaning">Enhanced Deep Cleaning</Link></li>
                      <li><Link to="/services/cleaning/janitorial">Janitorial Services</Link></li>
                      <li><Link to="/services/cleaning/floor-cleaning">Floor Cleaning</Link></li>
                    </ul>
                  </div>

                  {/* Facilities Management Column */}
                  <div className="dropdown-col">
                    <div className="col-header">
                      <Link to="/services/facilities-management" className="col-title no-submenu">Facilities Management</Link>
                    </div>
                    <div className="col-desc">
                      Dependable property support, maintenance, security & compliance.
                    </div>
                  </div>

                </div>
              </div>
            </li>

            <li className="nav-item">
              <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                Contact Us
              </NavLink>
            </li>
          </ul>

          <div className="nav-cta">
            <Link to="/contact?book=true" className="btn btn-outline-gold book-call-btn">
              Book Call
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
