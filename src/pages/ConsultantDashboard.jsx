import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Home, 
  Calendar, 
  BookOpen, 
  Users, 
  DollarSign, 
  Star, 
  Video, 
  Phone, 
  Plus, 
  Eye, 
  MessageSquare, 
  Award,
  Clock,
  Bell,
  LogOut,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { formatPrice, formatDate, formatTime } from '../utils/helpers';
import './ConsultantDashboard.css';

export default function ConsultantDashboard() {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'calendar', 'bookings', 'earnings', 'reviews', 'webinars', 'profile'

  // Profile Form State
  const [bio, setBio] = useState("Former IIT Delhi professor with 12+ years of experience guiding students toward top engineering colleges. I've helped 500+ students crack JEE Advanced and build rewarding careers in tech, research, and innovation.");
  const [fee, setFee] = useState(1499);

  // Mock Bookings list
  const [mockBookings, setMockBookings] = useState([
    { id: 101, student: "Amit Patel", class: "Class 12", date: "2026-07-01", time: "10:00", type: "video", status: "pending" },
    { id: 102, student: "Neha Singh", class: "Class 10", date: "2026-07-01", time: "14:00", type: "audio", status: "accepted" },
    { id: 103, student: "Kunal Das", class: "Graduate", date: "2026-07-02", time: "11:30", type: "video", status: "accepted" },
    { id: 104, student: "Ritu Verma", class: "Class 12", date: "2026-07-02", time: "16:00", type: "video", status: "pending" },
    { id: 105, student: "Siddharth K.", class: "Class 12", date: "2026-07-05", time: "10:00", type: "video", status: "accepted" }
  ]);

  const handleBookingAction = (id, action) => {
    setMockBookings(prev => prev.map(b => 
      b.id === id ? { ...b, status: action === 'accept' ? 'accepted' : 'cancelled' } : b
    ));
  };

  // Mock Webinars List
  const [mockWebinars, setMockWebinars] = useState([
    { id: 1, title: "Cracking JEE 2026: Complete Strategy Guide", date: "2026-07-15", attendees: 342, status: "scheduled", revenue: 0 },
    { id: 2, title: "IIT Admissions Counsel Blueprint Masterclass", date: "2026-06-25", attendees: 189, status: "completed", revenue: 28161 }
  ]);

  const [newWebinarTitle, setNewWebinarTitle] = useState('');
  const [newWebinarDate, setNewWebinarDate] = useState('');

  const handleCreateWebinar = (e) => {
    e.preventDefault();
    if (!newWebinarTitle || !newWebinarDate) return;

    setMockWebinars(prev => [
      ...prev,
      {
        id: Date.now(),
        title: newWebinarTitle,
        date: newWebinarDate,
        attendees: 0,
        status: 'scheduled',
        revenue: 0
      }
    ]);
    setNewWebinarTitle('');
    setNewWebinarDate('');
    alert('Webinar scheduled successfully!');
  };

  return (
    <div className="consultant-dashboard-page">
      <Navbar />

      <div className="dashboard-container">
        {/* Sidebar Nav */}
        <aside className="dashboard-sidebar">
          <div className="dashboard-sidebar__profile">
            <div className="avatar avatar--lg" style={{ backgroundColor: '#6366f1' }}>PS</div>
            <div className="info">
              <h4>Dr. Priya Sharma</h4>
              <p>Senior IIT/JEE Mentor</p>
            </div>
          </div>

          <nav className="dashboard-sidebar__nav">
            <button className={`nav-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
              <Home size={18} />
              <span>Overview</span>
            </button>
            <button className={`nav-btn ${activeTab === 'calendar' ? 'active' : ''}`} onClick={() => setActiveTab('calendar')}>
              <Calendar size={18} />
              <span>Weekly Calendar</span>
            </button>
            <button className={`nav-btn ${activeTab === 'bookings' ? 'active' : ''}`} onClick={() => setActiveTab('bookings')}>
              <BookOpen size={18} />
              <span>Student Requests</span>
            </button>
            <button className={`nav-btn ${activeTab === 'earnings' ? 'active' : ''}`} onClick={() => setActiveTab('earnings')}>
              <DollarSign size={18} />
              <span>Earnings Log</span>
            </button>
            <button className={`nav-btn ${activeTab === 'webinars' ? 'active' : ''}`} onClick={() => setActiveTab('webinars')}>
              <Video size={18} />
              <span>Webinar Manager</span>
            </button>
            <button className={`nav-btn ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
              <Users size={18} />
              <span>Profile Settings</span>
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

        {/* Content */}
        <main className="dashboard-content">
          <div className="dashboard-content__header">
            <div>
              <h2>Good afternoon, Dr. Priya! 👋</h2>
              <p>Your calendar agenda has 3 scheduled student reviews today.</p>
            </div>
            <button className="btn btn--icon btn--secondary dashboard-notification-btn">
              <Bell size={18} />
            </button>
          </div>

          {/* TAB 1: Overview */}
          {activeTab === 'overview' && (
            <div className="dashboard-tab-content animate-fade-in">
              <div className="dashboard-stats-grid">
                <div className="stat-box card border-slate-100">
                  <div className="icon-container icon-container--total">
                    <DollarSign size={22} />
                  </div>
                  <div>
                    <h3>₹1,24,500</h3>
                    <p>Total Revenue</p>
                  </div>
                </div>
                <div className="stat-box card border-slate-100">
                  <div className="icon-container icon-container--upcoming">
                    <Calendar size={22} />
                  </div>
                  <div>
                    <h3>{mockBookings.filter(b => b.status === 'accepted').length}</h3>
                    <p>Active Students</p>
                  </div>
                </div>
                <div className="stat-box card border-slate-100">
                  <div className="icon-container icon-container--saved">
                    <Star size={22} />
                  </div>
                  <div>
                    <h3>4.9 ★</h3>
                    <p>Rating Index</p>
                  </div>
                </div>
                <div className="stat-box card border-slate-100">
                  <div className="icon-container icon-container--match">
                    <Users size={22} />
                  </div>
                  <div>
                    <h3>512</h3>
                    <p>Total Mentored</p>
                  </div>
                </div>
              </div>

              <div className="dashboard-grid">
                <div className="dashboard-grid__left card border-slate-100">
                  <h3 className="card-title mb-4">Today's Agenda</h3>
                  <div className="session-cards-list">
                    {mockBookings.filter(b => b.status === 'accepted').slice(0, 3).map((b) => (
                      <div key={b.id} className="session-dashboard-card card border-slate-100">
                        <div className="session-dashboard-card__header">
                          <div className="avatar avatar--sm" style={{ backgroundColor: '#a855f7' }}>
                            {b.student.charAt(0)}
                          </div>
                          <div>
                            <h4>{b.student}</h4>
                            <p className="time">{b.class} • {formatTime(b.time)}</p>
                          </div>
                        </div>
                        <div className="session-dashboard-card__footer">
                          <span className="type-badge capitalize">
                            {b.type === 'video' ? <Video size={14} /> : <Phone size={14} />}
                            <span>{b.type} Call</span>
                          </span>
                          <button className="btn btn--primary btn--sm">Launch Room</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="dashboard-grid__right card border-slate-100">
                  <h3 className="card-title mb-4">Recent Reviews</h3>
                  <div className="reviews-quick-list">
                    <div className="review-item mb-3">
                      <div className="flex gap-1 mb-1">
                        <Star size={14} className="star star--filled" />
                        <Star size={14} className="star star--filled" />
                        <Star size={14} className="star star--filled" />
                        <Star size={14} className="star star--filled" />
                        <Star size={14} className="star star--filled" />
                      </div>
                      <p className="text-xs italic">"Dr. Priya completely changed my approach to JEE preparation. secured AIR 342!"</p>
                      <span className="text-xs text-muted block mt-1">— Arjun K.</span>
                    </div>
                    <div className="review-item">
                      <div className="flex gap-1 mb-1">
                        <Star size={14} className="star star--filled" />
                        <Star size={14} className="star star--filled" />
                        <Star size={14} className="star star--filled" />
                        <Star size={14} className="star star--filled" />
                        <Star size={14} className="star star--filled" />
                      </div>
                      <p className="text-xs italic">"Best career counselor for engineering aspirants. ECE vs CSE doubts resolved."</p>
                      <span className="text-xs text-muted block mt-1">— Sneha M.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Calendar */}
          {activeTab === 'calendar' && (
            <div className="dashboard-tab-content animate-fade-in">
              <div className="card border-slate-100 p-6">
                <h3 className="card-title mb-4">Interactive Weekly Calendar</h3>
                <p className="text-muted mb-6">Select time slots to set blockout times or review student bookings.</p>
                
                <div className="weekly-calendar-grid">
                  <div className="calendar-hour-col">
                    <div className="header-cell">Hour</div>
                    <div className="hour-cell">09:00 AM</div>
                    <div className="hour-cell">10:00 AM</div>
                    <div className="hour-cell">11:00 AM</div>
                    <div className="hour-cell">12:00 PM</div>
                    <div className="hour-cell">01:00 PM</div>
                    <div className="hour-cell">02:00 PM</div>
                    <div className="hour-cell">03:00 PM</div>
                    <div className="hour-cell">04:00 PM</div>
                  </div>
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day) => (
                    <div key={day} className="calendar-day-col">
                      <div className="header-cell">{day}</div>
                      <div className="slot-cell available">Free</div>
                      <div className="slot-cell booked">
                        <span>Amit P.</span>
                        <span className="time">10:00 AM</span>
                      </div>
                      <div className="slot-cell available">Free</div>
                      <div className="slot-cell available">Free</div>
                      <div className="slot-cell lunch">Lunch</div>
                      <div className="slot-cell booked">
                        <span>Neha S.</span>
                        <span className="time">02:00 PM</span>
                      </div>
                      <div className="slot-cell available">Free</div>
                      <div className="slot-cell blockout">Blocked</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Bookings */}
          {activeTab === 'bookings' && (
            <div className="dashboard-tab-content animate-fade-in">
              <div className="card border-slate-100 p-6">
                <h3 className="card-title mb-6">Student Session Requests</h3>

                <div className="bookings-table-container">
                  <table className="bookings-table">
                    <thead>
                      <tr>
                        <th>Student</th>
                        <th>Class Level</th>
                        <th>Scheduled Date</th>
                        <th>Time Slot</th>
                        <th>Call Mode</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockBookings.map((b) => (
                        <tr key={b.id}>
                          <td>{b.student}</td>
                          <td>{b.class}</td>
                          <td>{formatDate(b.date)}</td>
                          <td>{formatTime(b.time)}</td>
                          <td className="capitalize">{b.type}</td>
                          <td>
                            <span className={`badge badge--${b.status === 'accepted' ? 'success' : b.status === 'pending' ? 'warning' : 'error'}`}>
                              {b.status}
                            </span>
                          </td>
                          <td>
                            {b.status === 'pending' ? (
                              <div className="flex gap-1">
                                <button className="btn btn--primary btn--sm py-1" onClick={() => handleBookingAction(b.id, 'accept')}>Accept</button>
                                <button className="btn btn--secondary btn--sm py-1 text-error" onClick={() => handleBookingAction(b.id, 'cancel')}>Reject</button>
                              </div>
                            ) : (
                              <span className="text-muted text-xs">No Actions Available</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Earnings */}
          {activeTab === 'earnings' && (
            <div className="dashboard-tab-content animate-fade-in">
              <div className="card border-slate-100 p-6">
                <h3 className="card-title mb-6">Earnings Analytics Log</h3>

                <div className="earnings-summary-box mb-8">
                  <div>
                    <span className="label">Monthly Revenue</span>
                    <h2 className="font-bold text-3xl">₹58,161</h2>
                  </div>
                  <div className="chart-bar-container flex items-end gap-3 h-32">
                    <div className="chart-bar" style={{ height: '35%' }} data-tooltip="Jan: ₹18K"></div>
                    <div className="chart-bar" style={{ height: '55%' }} data-tooltip="Feb: ₹28K"></div>
                    <div className="chart-bar" style={{ height: '42%' }} data-tooltip="Mar: ₹22K"></div>
                    <div className="chart-bar" style={{ height: '70%' }} data-tooltip="Apr: ₹35K"></div>
                    <div className="chart-bar animate-pulse" style={{ height: '90%' }} data-tooltip="May: ₹58K"></div>
                  </div>
                </div>

                <h4 className="section-subtitle mb-4 text-start">Transaction History</h4>
                <div className="transaction-history">
                  {[
                    { id: 1, name: "Arjun Kapoor", date: "2026-06-28", fee: 1499 },
                    { id: 2, name: "Sneha Reddy", date: "2026-06-25", fee: 1499 },
                    { id: 3, name: "Rahul Verma", date: "2026-06-20", fee: 1499 }
                  ].map((tx) => (
                    <div key={tx.id} className="tx-row flex justify-between items-center py-3 border-bottom border-slate-100">
                      <div>
                        <h4 className="font-semibold text-sm">{tx.name}</h4>
                        <span className="text-xs text-muted">Session Complete • {formatDate(tx.date)}</span>
                      </div>
                      <span className="font-bold text-success">+{formatPrice(tx.fee)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: Webinars */}
          {activeTab === 'webinars' && (
            <div className="dashboard-tab-content animate-fade-in">
              <div className="grid grid--2 gap-6">
                {/* Creator form */}
                <div className="card border-slate-100 p-6">
                  <h3 className="card-title mb-4">Schedule Public Webinar</h3>
                  <form onSubmit={handleCreateWebinar} className="flex flex-col gap-4">
                    <div className="input-group">
                      <label htmlFor="webinar-title-input">Webinar Title</label>
                      <input
                        id="webinar-title-input"
                        type="text"
                        placeholder="e.g., Target Milestones for IIT preparation"
                        value={newWebinarTitle}
                        onChange={(e) => setNewWebinarTitle(e.target.value)}
                        required
                        className="input"
                      />
                    </div>
                    <div className="input-group">
                      <label htmlFor="webinar-date-input">Date & Time</label>
                      <input
                        id="webinar-date-input"
                        type="datetime-local"
                        value={newWebinarDate}
                        onChange={(e) => setNewWebinarDate(e.target.value)}
                        required
                        className="input"
                      />
                    </div>
                    <button type="submit" className="btn btn--primary btn--full mt-2">
                      <Plus size={16} />
                      <span>Schedule Live Event</span>
                    </button>
                  </form>
                </div>

                {/* List webinars */}
                <div className="card border-slate-100 p-6">
                  <h3 className="card-title mb-4">Active & Scheduled Webinars</h3>
                  <div className="webinars-list-col">
                    {mockWebinars.map((w) => (
                      <div key={w.id} className="webinar-dashboard-row card border-slate-100 mb-2">
                        <div>
                          <h4 className="font-semibold text-sm">{w.title}</h4>
                          <span className="text-xs text-muted">{formatDate(w.date)} • {w.attendees} Registered</span>
                        </div>
                        <span className={`badge badge--${w.status === 'completed' ? 'success' : 'primary'}`}>
                          {w.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: Profile Editor */}
          {activeTab === 'profile' && (
            <div className="dashboard-tab-content animate-fade-in">
              <div className="card border-slate-100 p-6">
                <h3 className="card-title mb-6">Profile Settings</h3>
                <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); alert('Profile updated!'); }}>
                  <div className="input-group">
                    <label htmlFor="bio-textarea">Biography Overview</label>
                    <textarea 
                      id="bio-textarea"
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      rows="4"
                      className="input"
                    ></textarea>
                  </div>

                  <div className="input-group">
                    <label htmlFor="session-fee-input">Session Mentoring Fee (₹)</label>
                    <input 
                      id="session-fee-input"
                      type="number"
                      value={fee}
                      onChange={(e) => setFee(parseInt(e.target.value, 10))}
                      className="input"
                    />
                  </div>

                  <button type="submit" className="btn btn--primary mt-4 align-self-start">
                    Save Profile Changes
                  </button>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}
