import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Home, 
  Calendar, 
  Bookmark, 
  Sparkles, 
  Map, 
  Video, 
  Phone, 
  Star, 
  ChevronRight, 
  Bell, 
  User, 
  TrendingUp, 
  Target, 
  BookOpen, 
  Award, 
  Compass,
  LogOut,
  Clock
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { consultants } from '../data/consultants';
import { formatDate, formatTime, formatPrice } from '../utils/helpers';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import './StudentDashboard.css';

export default function StudentDashboard() {
  const { bookings, savedConsultants, toggleSaveConsultant, searchPreferences } = useApp();
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'sessions', 'saved', 'ai-paths', 'roadmap'

  // Filter bookings
  const upcomingBookings = bookings.filter(b => b.status === 'upcoming');
  const pastBookings = bookings.filter(b => b.status === 'completed');

  // Filter saved consultants
  const savedList = consultants.filter(c => savedConsultants.includes(c.id));

  // Compute matched score recommendation (mock based on saved or default)
  const aiMatches = consultants.slice(0, 4).map(c => ({
    ...c,
    matchScore: c.id === 1 ? 98 : c.id === 9 ? 94 : c.id === 6 ? 91 : 85
  }));

  const handleUnsave = (id, e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaveConsultant(id);
  };

  return (
    <div className="student-dashboard-page">
      <Navbar />

      <div className="dashboard-container">
        {/* Sidebar Navigation */}
        <aside className="dashboard-sidebar">
          <div className="dashboard-sidebar__profile">
            <div className="avatar avatar--lg" style={{ backgroundColor: '#8b5cf6' }}>SK</div>
            <div className="info">
              <h4>Siddharth Kumar</h4>
              <p>Class 12 • Science PCM</p>
            </div>
          </div>

          <nav className="dashboard-sidebar__nav">
            <button 
              className={`nav-btn ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <Home size={18} />
              <span>Overview</span>
            </button>
            <button 
              className={`nav-btn ${activeTab === 'sessions' ? 'active' : ''}`}
              onClick={() => setActiveTab('sessions')}
            >
              <Calendar size={18} />
              <span>My Sessions</span>
              {upcomingBookings.length > 0 && (
                <span className="badge badge--primary ml-auto">{upcomingBookings.length}</span>
              )}
            </button>
            <button 
              className={`nav-btn ${activeTab === 'saved' ? 'active' : ''}`}
              onClick={() => setActiveTab('saved')}
            >
              <Bookmark size={18} />
              <span>Saved Consultants</span>
              {savedList.length > 0 && (
                <span className="badge badge--secondary ml-auto">{savedList.length}</span>
              )}
            </button>
            <button 
              className={`nav-btn ${activeTab === 'ai-paths' ? 'active' : ''}`}
              onClick={() => setActiveTab('ai-paths')}
            >
              <Sparkles size={18} />
              <span>AI Recommendations</span>
            </button>
            <button 
              className={`nav-btn ${activeTab === 'roadmap' ? 'active' : ''}`}
              onClick={() => setActiveTab('roadmap')}
            >
              <Map size={18} />
              <span>Career Roadmap</span>
            </button>
          </nav>

          <div className="divider"></div>

          <div className="dashboard-sidebar__footer">
            <Link to="/" className="nav-btn logout-btn">
              <LogOut size={18} />
              <span>Sign Out</span>
            </Link>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="dashboard-content">
          {/* Welcome Header */}
          <div className="dashboard-content__header">
            <div>
              <h2>Welcome back, Siddharth! 👋</h2>
              <p>Here is what is happening with your career goals today.</p>
            </div>
            <button className="btn btn--icon btn--secondary dashboard-notification-btn" aria-label="Notifications">
              <Bell size={18} />
            </button>
          </div>

          {/* TAB 1: Overview */}
          {activeTab === 'overview' && (
            <div className="dashboard-tab-content animate-fade-in">
              {/* Quick stats row */}
              <div className="dashboard-stats-grid">
                <div className="stat-box card border-slate-100">
                  <div className="icon-container icon-container--total">
                    <Calendar size={22} />
                  </div>
                  <div>
                    <h3>{bookings.length}</h3>
                    <p>Total Bookings</p>
                  </div>
                </div>
                <div className="stat-box card border-slate-100">
                  <div className="icon-container icon-container--upcoming">
                    <Clock size={22} />
                  </div>
                  <div>
                    <h3>{upcomingBookings.length}</h3>
                    <p>Upcoming Sessions</p>
                  </div>
                </div>
                <div className="stat-box card border-slate-100">
                  <div className="icon-container icon-container--saved">
                    <Bookmark size={22} />
                  </div>
                  <div>
                    <h3>{savedList.length}</h3>
                    <p>Saved Consultants</p>
                  </div>
                </div>
                <div className="stat-box card border-slate-100">
                  <div className="icon-container icon-container--match">
                    <Sparkles size={22} />
                  </div>
                  <div>
                    <h3>98%</h3>
                    <p>Highest Match Score</p>
                  </div>
                </div>
              </div>

              {/* Two column grid */}
              <div className="dashboard-grid">
                {/* Upcoming list */}
                <div className="dashboard-grid__left card border-slate-100">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="card-title">Next Scheduled Calls</h3>
                    <button className="btn btn--ghost btn--sm" onClick={() => setActiveTab('sessions')}>
                      View All
                    </button>
                  </div>

                  {upcomingBookings.length > 0 ? (
                    <div className="session-cards-list">
                      {upcomingBookings.map((b) => (
                        <div key={b.id} className="session-dashboard-card card border-slate-100">
                          <div className="session-dashboard-card__header">
                            <div className="avatar avatar--sm" style={{ backgroundColor: b.consultantColor }}>
                              {b.consultantInitials}
                            </div>
                            <div>
                              <h4>{b.consultantName}</h4>
                              <p className="time">{formatDate(b.date)} • {formatTime(b.time)}</p>
                            </div>
                          </div>
                          <div className="session-dashboard-card__footer">
                            <span className="type-badge capitalize">
                              {b.type === 'video' ? <Video size={14} /> : <Phone size={14} />}
                              <span>{b.type} Session</span>
                            </span>
                            <button className="btn btn--primary btn--sm">
                              Join Meeting
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-section text-center py-6">
                      <p>No upcoming sessions scheduled.</p>
                      <Link to="/search-results" className="btn btn--secondary btn--sm mt-2">
                        Find a Consultant
                      </Link>
                    </div>
                  )}
                </div>

                {/* Quick actions or career path updates */}
                <div className="dashboard-grid__right card border-slate-100">
                  <h3 className="card-title mb-4">Milestone Tracker</h3>
                  <div className="milestone-bullets">
                    <div className="milestone-bullet milestone-bullet--done">
                      <div className="circle"><Check size={12} /></div>
                      <div>
                        <h4>Stream Selection</h4>
                        <p>Completed post Class 10 assessment.</p>
                      </div>
                    </div>
                    <div className="milestone-bullet milestone-bullet--active">
                      <div className="circle"><Clock size={12} /></div>
                      <div>
                        <h4>JEE Exam Preparation Planning</h4>
                        <p>Under review with Dr. Priya Sharma.</p>
                      </div>
                    </div>
                    <div className="milestone-bullet">
                      <div className="circle">3</div>
                      <div>
                        <h4>College Applications</h4>
                        <p>IIT/NIT selection target preference list.</p>
                      </div>
                    </div>
                  </div>
                  <button className="btn btn--secondary btn--sm btn--full mt-4" onClick={() => setActiveTab('roadmap')}>
                    Open Interactive Roadmap
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Sessions */}
          {activeTab === 'sessions' && (
            <div className="dashboard-tab-content animate-fade-in">
              <div className="card border-slate-100 p-6">
                <h3 className="card-title mb-6">Mentorship Session History</h3>
                
                <h4 className="section-subtitle mb-3 text-start">Upcoming Scheduled Calls</h4>
                {upcomingBookings.length > 0 ? (
                  <div className="grid grid--2 mb-8">
                    {upcomingBookings.map((b) => (
                      <div key={b.id} className="session-dashboard-card card border-slate-200">
                        <div className="session-dashboard-card__header">
                          <div className="avatar" style={{ backgroundColor: b.consultantColor }}>
                            {b.consultantInitials}
                          </div>
                          <div>
                            <h4>{b.consultantName}</h4>
                            <p className="time">{formatDate(b.date)} • {formatTime(b.time)}</p>
                          </div>
                        </div>
                        <div className="session-dashboard-card__footer">
                          <span className="type-badge capitalize">
                            {b.type === 'video' ? <Video size={14} /> : <Phone size={14} />}
                            <span>{b.type} Call</span>
                          </span>
                          <div className="flex gap-2">
                            <button className="btn btn--secondary btn--sm">Reschedule</button>
                            <button className="btn btn--primary btn--sm">Join Meeting</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted text-sm mb-8">No scheduled calls found.</p>
                )}

                <h4 className="section-subtitle mb-3 text-start">Past Mentored Sessions</h4>
                {pastBookings.length > 0 ? (
                  <div className="past-sessions-list">
                    {pastBookings.map((b) => (
                      <div key={b.id} className="past-session-row card border-slate-100">
                        <div className="profile-cell">
                          <div className="avatar avatar--sm" style={{ backgroundColor: b.consultantColor }}>
                            {b.consultantInitials}
                          </div>
                          <div>
                            <h4>{b.consultantName}</h4>
                            <span className="text-xs text-muted capitalize">{b.type} Call Completed</span>
                          </div>
                        </div>
                        <div className="date-cell">
                          <span>{formatDate(b.date)}</span>
                          <span className="time">{formatTime(b.time)}</span>
                        </div>
                        <div className="rating-cell">
                          {b.rating ? (
                            <div className="stars flex gap-1">
                              {Array.from({ length: b.rating }).map((_, i) => (
                                <Star key={i} className="star star--filled" size={14} />
                              ))}
                            </div>
                          ) : (
                            <button className="btn btn--secondary btn--sm">Rate Session</button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted text-sm">No completed sessions found.</p>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: Saved */}
          {activeTab === 'saved' && (
            <div className="dashboard-tab-content animate-fade-in">
              <div className="card border-slate-100 p-6">
                <h3 className="card-title mb-6">Saved Career Consultants</h3>

                {savedList.length > 0 ? (
                  <div className="grid grid--3">
                    {savedList.map((c) => (
                      <Link to={`/consultant/${c.id}`} key={c.id} className="saved-consultant-card card border-slate-200">
                        <div className="saved-consultant-card__header">
                          <div className="avatar" style={{ backgroundColor: c.color }}>
                            {c.initials}
                          </div>
                          <div>
                            <h4>{c.name}</h4>
                            <p>{c.title}</p>
                          </div>
                        </div>
                        <div className="saved-consultant-card__body">
                          <div className="flex items-center gap-1 text-xs mb-3">
                            <Star className="star star--filled" size={12} />
                            <span className="font-semibold">{c.rating}</span>
                            <span className="text-muted">({c.reviewCount} reviews)</span>
                          </div>
                          <div className="specs flex flex-wrap gap-1">
                            {c.specializations.slice(0, 2).map((s, i) => (
                              <span key={i} className="tag">{s}</span>
                            ))}
                          </div>
                        </div>
                        <div className="saved-consultant-card__footer">
                          <button className="btn btn--ghost btn--sm text-error" onClick={(e) => handleUnsave(c.id, e)}>
                            Remove
                          </button>
                          <Link to={`/booking/${c.id}`} className="btn btn--primary btn--sm">
                            Book Call
                          </Link>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-muted">You haven't saved any career consultant profiles yet.</p>
                    <Link to="/search-results" className="btn btn--primary btn--sm mt-3">
                      Search Consultants
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: AI Path Recommendations */}
          {activeTab === 'ai-paths' && (
            <div className="dashboard-tab-content animate-fade-in">
              <div className="card border-slate-100 p-6">
                <h3 className="card-title mb-6">AI Profile Recommendations</h3>
                <p className="text-muted mb-6">Based on your interests in Engineering, Physics, and JEE Milestones, we recommend consulting these top matching specialists:</p>

                <div className="grid grid--2">
                  {aiMatches.map((c) => (
                    <div key={c.id} className="ai-match-row card border-slate-200">
                      <div className="ai-match-row__header">
                        <div className="avatar" style={{ backgroundColor: c.color }}>
                          {c.initials}
                        </div>
                        <div className="info">
                          <h4>{c.name}</h4>
                          <p>{c.title}</p>
                        </div>
                        <div className="match-pill">
                          <Sparkles size={12} />
                          <span>{c.matchScore}% Match</span>
                        </div>
                      </div>
                      <p className="bio text-sm mt-3 text-muted">
                        Specializes in {c.specializations.join(', ')} with {c.experience} years of school and college prep guidance track records.
                      </p>
                      <div className="divider"></div>
                      <div className="flex justify-between items-center">
                        <span className="price font-bold">{formatPrice(c.sessionFee)} / session</span>
                        <div className="flex gap-2">
                          <Link to={`/consultant/${c.id}`} className="btn btn--secondary btn--sm">Profile</Link>
                          <Link to={`/booking/${c.id}`} className="btn btn--primary btn--sm">Book</Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: Career Roadmap */}
          {activeTab === 'roadmap' && (
            <div className="dashboard-tab-content animate-fade-in">
              <div className="card border-slate-100 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="card-title margin-0">Visual Career Journey Roadmap</h3>
                  <span className="badge badge--success">JEE Aspirant Path</span>
                </div>

                <div className="roadmap-flow">
                  <div className="roadmap-flow__step completed">
                    <div className="icon-marker"><Check size={16} /></div>
                    <div className="details">
                      <h4>Class 10 Stream Selection</h4>
                      <p className="text-xs text-muted">Completed in 2024. Stream Selected: Science PCM</p>
                      <span className="status-label">Completed</span>
                    </div>
                  </div>

                  <div className="roadmap-flow__step active">
                    <div className="icon-marker"><Compass size={16} /></div>
                    <div className="details">
                      <h4>JEE Advanced Exam Strategy Plan</h4>
                      <p className="text-xs text-muted">Active. Scheduled session with Dr. Priya Sharma on JEE revision blueprint roadmap.</p>
                      <span className="status-label">In Progress</span>
                    </div>
                  </div>

                  <div className="roadmap-flow__step pending">
                    <div className="icon-marker"><Target size={16} /></div>
                    <div className="details">
                      <h4>College Preference Ordering & Target Selection</h4>
                      <p className="text-xs text-muted">Milestone locked. Select top choice engineering colleges (IIT Bombay, Delhi, Madras).</p>
                      <span className="status-label">Locked</span>
                    </div>
                  </div>

                  <div className="roadmap-flow__step pending">
                    <div className="icon-marker"><Award size={16} /></div>
                    <div className="details">
                      <h4>JOSAA Counselling Prep & Admission</h4>
                      <p className="text-xs text-muted">Final target milestone. Finalize counseling seats and admission criteria verification.</p>
                      <span className="status-label">Locked</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}
