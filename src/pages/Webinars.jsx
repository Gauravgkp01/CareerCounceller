import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Users, 
  Play, 
  Search, 
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { webinars } from '../data/webinars';
import { useApp } from '../context/AppContext';
import { formatDate, formatTime, daysUntil, formatPrice } from '../utils/helpers';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import './Webinars.css';

export default function Webinars() {
  const { registeredWebinars, toggleWebinarRegistration } = useApp();
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Hero Featured Webinar (Always the first one)
  const featuredWebinar = webinars[0];

  // Filtering webinars
  const filteredWebinars = useMemo(() => {
    return webinars.filter(webinar => {
      // 1. Tab filter
      if (activeTab !== 'All' && webinar.category !== activeTab) return false;

      // 2. Search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = webinar.title.toLowerCase().includes(query);
        const matchesDesc = webinar.description.toLowerCase().includes(query);
        const matchesConsultant = webinar.consultantName.toLowerCase().includes(query);
        if (!matchesTitle && !matchesDesc && !matchesConsultant) return false;
      }

      return true;
    });
  }, [activeTab, searchQuery]);

  const handleRegister = (id, e) => {
    e.preventDefault();
    toggleWebinarRegistration(id);
  };

  const isFeaturedRegistered = registeredWebinars.includes(featuredWebinar.id);

  return (
    <div className="webinars-page">
      <Navbar />

      <main className="container section">
        {/* Banner Section / Featured Webinar */}
        <div className="featured-webinar card glass">
          <div className="featured-webinar__cover" style={{ background: featuredWebinar.coverGradient }}>
            <div className="featured-webinar__badge">
              <Sparkles size={14} />
              <span>Featured Masterclass</span>
            </div>
            <div className="featured-webinar__countdown">
              Starts in {daysUntil(featuredWebinar.date)} days
            </div>
          </div>

          <div className="featured-webinar__body">
            <span className="featured-webinar__category badge badge--primary">{featuredWebinar.category}</span>
            <h2 className="featured-webinar__title">
              <Link to={`/webinar/${featuredWebinar.id}`}>{featuredWebinar.title}</Link>
            </h2>
            <p className="featured-webinar__desc">{featuredWebinar.description}</p>

            <div className="featured-webinar__meta">
              <div className="meta-item">
                <CalendarIcon size={16} />
                <span>{formatDate(featuredWebinar.date)}</span>
              </div>
              <div className="meta-item">
                <Clock size={16} />
                <span>{formatTime(featuredWebinar.time)} • {featuredWebinar.duration} mins</span>
              </div>
              <div className="meta-item">
                <Users size={16} />
                <span>{featuredWebinar.attendees} / {featuredWebinar.maxAttendees} Registered</span>
              </div>
            </div>

            <div className="divider"></div>

            <div className="featured-webinar__footer">
              <div className="consultant-info">
                <div className="avatar avatar--sm" style={{ backgroundColor: featuredWebinar.consultantColor }}>
                  {featuredWebinar.consultantInitials}
                </div>
                <div>
                  <span className="name">{featuredWebinar.consultantName}</span>
                  <span className="role">Senior Host</span>
                </div>
              </div>

              <div className="featured-webinar__actions">
                <Link to={`/webinar/${featuredWebinar.id}`} className="btn btn--secondary">
                  Learn More
                </Link>
                <button 
                  className={`btn btn--primary ${isFeaturedRegistered ? 'registered' : ''}`}
                  onClick={(e) => handleRegister(featuredWebinar.id, e)}
                >
                  {isFeaturedRegistered ? (
                    <>
                      <CheckCircle2 size={16} />
                      <span>Registered</span>
                    </>
                  ) : (
                    <span>Register Free</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Toolbar & Filters */}
        <div className="webinars-toolbar">
          <div className="webinars-tabs">
            {['All', 'Career Guidance', 'College Admissions', 'Study Abroad'].map((tab) => (
              <button
                key={tab}
                className={`webinars-tab ${activeTab === tab ? 'webinars-tab--active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="webinars-search">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search webinars, hosts, topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        {/* Webinars Grid */}
        <div className="webinars-grid grid grid--3">
          {filteredWebinars.map((webinar) => {
            const isRegistered = registeredWebinars.includes(webinar.id);
            const pctFill = (webinar.attendees / webinar.maxAttendees) * 100;
            
            return (
              <Link to={`/webinar/${webinar.id}`} key={webinar.id} className="webinar-grid-card card">
                <div 
                  className="webinar-grid-card__cover" 
                  style={{ background: webinar.coverGradient }}
                >
                  <span className="category-tag">{webinar.category}</span>
                </div>

                <div className="webinar-grid-card__body">
                  <div className="webinar-grid-card__time">
                    <CalendarIcon size={14} />
                    <span>{formatDate(webinar.date)} • {formatTime(webinar.time)}</span>
                  </div>

                  <h3 className="webinar-grid-card__title">{webinar.title}</h3>

                  <div className="webinar-grid-card__hosts">
                    <div className="avatar avatar--sm" style={{ backgroundColor: webinar.consultantColor }}>
                      {webinar.consultantInitials}
                    </div>
                    <span>{webinar.consultantName}</span>
                  </div>

                  {/* Seat availability bar */}
                  <div className="webinar-grid-card__seats">
                    <div className="flex justify-between text-xs text-muted mb-1">
                      <span>Capacity booked</span>
                      <span>{webinar.attendees} / {webinar.maxAttendees}</span>
                    </div>
                    <div className="seats-bar">
                      <div className="seats-bar__fill" style={{ width: `${pctFill}%` }}></div>
                    </div>
                  </div>
                </div>

                <div className="webinar-grid-card__footer">
                  <div className="price-tag">
                    {webinar.price === 0 ? (
                      <span className="badge badge--success">FREE</span>
                    ) : (
                      <span className="price font-bold">{formatPrice(webinar.price)}</span>
                    )}
                  </div>
                  <button 
                    className={`btn btn--sm ${isRegistered ? 'btn--secondary' : 'btn--primary'}`}
                    onClick={(e) => handleRegister(webinar.id, e)}
                  >
                    {isRegistered ? 'Registered ✓' : 'Register'}
                  </button>
                </div>
              </Link>
            );
          })}
        </div>

        {filteredWebinars.length === 0 && (
          <div className="empty-state card text-center glass">
            <h3>No webinars found</h3>
            <p>Try refining your search queries or selecting a different category filter.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
