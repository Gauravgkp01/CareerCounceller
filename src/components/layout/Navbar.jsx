import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles, User, GraduationCap, Briefcase } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { userType, setUserType } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const toggleUserType = () => {
    const nextType = userType === 'student' ? 'consultant' : 'student';
    setUserType(nextType);
    if (nextType === 'student') {
      navigate('/student-dashboard');
    } else {
      navigate('/consultant-dashboard');
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__container">
        <Link to="/" className="navbar__logo">
          <div className="navbar__logo-icon">
            <GraduationCap className="navbar__logo-svg" size={24} />
          </div>
          <span className="navbar__logo-text">Career<span className="navbar__logo-text--alt">Verse</span></span>
        </Link>

        {/* Desktop Menu */}
        <div className="navbar__menu">
          <Link to="/" className={`navbar__link ${isActive('/') ? 'navbar__link--active' : ''}`}>
            Home
          </Link>
          <Link to="/search-results" className={`navbar__link ${isActive('/search-results') ? 'navbar__link--active' : ''}`}>
            Find Consultants
          </Link>
          <Link to="/webinars" className={`navbar__link ${isActive('/webinars') ? 'navbar__link--active' : ''}`}>
            Webinars
          </Link>
          <Link to="/ai-search" className="navbar__link navbar__link--ai animate-pulse">
            <Sparkles size={16} />
            <span>AI Career Match</span>
          </Link>
        </div>

        <div className="navbar__actions">
          <button className="navbar__toggle-role btn btn--secondary btn--sm" onClick={toggleUserType}>
            {userType === 'student' ? (
              <>
                <Briefcase size={14} />
                <span>For Consultants</span>
              </>
            ) : (
              <>
                <GraduationCap size={14} />
                <span>For Students</span>
              </>
            )}
          </button>

          <Link to={userType === 'student' ? '/student-dashboard' : '/consultant-dashboard'} className="btn btn--primary btn--sm navbar__dashboard-btn">
            <User size={16} />
            <span>Dashboard</span>
          </Link>

          <button className="navbar__mobile-btn" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`navbar__drawer ${isOpen ? 'navbar__drawer--open' : ''}`}>
        <div className="navbar__drawer-content">
          <Link to="/" className="navbar__drawer-link">Home</Link>
          <Link to="/search-results" className="navbar__drawer-link">Find Consultants</Link>
          <Link to="/webinars" className="navbar__drawer-link">Webinars</Link>
          <Link to="/ai-search" className="navbar__drawer-link navbar__drawer-link--ai">
            <Sparkles size={18} />
            <span>AI Career Match</span>
          </Link>
          <div className="divider"></div>
          <div className="navbar__drawer-actions">
            <button className="btn btn--secondary btn--full" onClick={toggleUserType}>
              {userType === 'student' ? 'Switch to Consultant Mode' : 'Switch to Student Mode'}
            </button>
            <Link to={userType === 'student' ? '/student-dashboard' : '/consultant-dashboard'} className="btn btn--primary btn--full">
              Go to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
