import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  Users, 
  Play, 
  MessageSquare, 
  ThumbsUp, 
  Send, 
  ArrowLeft, 
  Share2, 
  CheckCircle2,
  Tv
} from 'lucide-react';
import { webinars } from '../data/webinars';
import { consultants } from '../data/consultants';
import { useApp } from '../context/AppContext';
import { formatDate, formatTime, daysUntil, formatPrice } from '../utils/helpers';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import './WebinarDetail.css';

export default function WebinarDetail() {
  const { id } = useParams();
  const { registeredWebinars, toggleWebinarRegistration } = useApp();
  const [chatMessage, setChatMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const webinar = webinars.find(w => w.id === parseInt(id, 10));
  const consultant = webinar ? consultants.find(c => c.id === webinar.consultantId) : null;

  // Mock Simulated Chat Messages
  const [chatMessages, setChatMessages] = useState([
    { user: "Aarav Gupta", text: "Looking forward to this session! Stream choice is stressing me out.", time: "14:02" },
    { user: "Priya Iyer", text: "Will you cover preparation tips for both Science and Commerce?", time: "14:05" },
    { user: "Rohan Das", text: "Can we ask questions directly to the speaker at the end?", time: "14:06" },
    { user: "Simran K.", text: "Hello everyone! Stoked to learn today.", time: "14:08" },
    { user: "Meera Sen", text: "Is this helpful for Class 10 students too?", time: "14:10" }
  ]);

  // Mock Q&A List
  const [questions, setQuestions] = useState([
    { id: 1, text: "What is the minimum score required to prepare for a software engineering career path?", upvotes: 18, answered: false },
    { id: 2, text: "How early should we start mock test preparations for JEE?", upvotes: 15, answered: true },
    { id: 3, text: "Can a Commerce student transition to Data Science later?", upvotes: 9, answered: false }
  ]);

  // Auto-simulate other users posting chat messages every 15 seconds for realism
  useEffect(() => {
    const mockUsers = ["Amit Patel", "Sneha Roy", "Vikas Rao", "Nikita Singh", "Kunal Shah"];
    const mockTexts = [
      "Super excited about this!",
      "I have my NEET prep doubts, hope we cover that.",
      "The roadmap looks very comprehensive.",
      "Thanks CareerVerse for organizing this free workshop!",
      "Is study abroad cheaper if we secure scholarships early?"
    ];

    const interval = setInterval(() => {
      const randomUser = mockUsers[Math.floor(Math.random() * mockUsers.length)];
      const randomText = mockTexts[Math.floor(Math.random() * mockTexts.length)];
      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      setChatMessages(prev => [
        ...prev,
        { user: randomUser, text: randomText, time: timeStr }
      ]);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  if (!webinar) {
    return (
      <div className="webinar-error-page">
        <Navbar />
        <div className="container text-center section">
          <h2>Webinar Not Found</h2>
          <p>The webinar you are looking for does not exist or has already completed.</p>
          <Link to="/webinars" className="btn btn--primary btn--sm">
            Back to Webinars
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const isRegistered = registeredWebinars.includes(webinar.id);

  const handleRegister = () => {
    toggleWebinarRegistration(webinar.id);
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    setChatMessages(prev => [
      ...prev,
      { user: "You (Siddharth)", text: chatMessage.trim(), time: timeStr }
    ]);
    setChatMessage('');
  };

  const handleUpvote = (qid) => {
    setQuestions(prev => prev.map(q => 
      q.id === qid ? { ...q, upvotes: q.upvotes + 1 } : q
    ));
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="webinar-detail-page">
      <Navbar />

      <main className="container section">
        {/* Back link */}
        <div className="webinar-back-link">
          <Link to="/webinars" className="flex items-center gap-1 text-muted text-sm mb-4">
            <ArrowLeft size={16} />
            <span>Back to Webinars</span>
          </Link>
        </div>

        {/* Hero Banner */}
        <div className="webinar-detail-hero card" style={{ background: webinar.coverGradient }}>
          <div className="webinar-detail-hero__overlay"></div>
          <div className="webinar-detail-hero__content">
            <span className="category-badge">{webinar.category}</span>
            <h1 className="webinar-title">{webinar.title}</h1>
            <p className="webinar-subtitle">Hosted by {webinar.consultantName} • Certified Career Mentor</p>
            
            <div className="webinar-detail-hero__stats">
              <div className="stat">
                <Calendar size={16} />
                <span>{formatDate(webinar.date)}</span>
              </div>
              <div className="stat">
                <Clock size={16} />
                <span>{formatTime(webinar.time)} ({webinar.duration} mins)</span>
              </div>
              <div className="stat">
                <Users size={16} />
                <span>{webinar.attendees} registered already</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="webinar-layout">
          {/* Left Column: Details & Interaction */}
          <div className="webinar-layout__main">
            {/* Description */}
            <section className="webinar-section card card--flat">
              <h3 className="webinar-section__title">About this Masterclass</h3>
              <p className="webinar-section__text">{webinar.description}</p>
            </section>

            {/* Syllabus topics */}
            <section className="webinar-section card card--flat">
              <h3 className="webinar-section__title">Key Takeaways & Topics</h3>
              <ul className="topics-list">
                {webinar.topics.map((topic, i) => (
                  <li key={i} className="topic-item">
                    <CheckCircle2 size={16} className="topic-icon" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Target Audience */}
            <section className="webinar-section card card--flat">
              <h3 className="webinar-section__title">Who Should Attend</h3>
              <ul className="audience-list">
                {webinar.whoShouldAttend.map((target, i) => (
                  <li key={i} className="audience-item">
                    <span>• {target}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Live Chat Simulated panel */}
            <section className="webinar-section card card--flat chat-panel">
              <div className="chat-panel__header">
                <MessageSquare size={18} />
                <h4>Live Room Chat</h4>
                <span className="live-indicator">● Live</span>
              </div>
              <div className="chat-panel__messages">
                {chatMessages.map((msg, i) => (
                  <div key={i} className="chat-message">
                    <span className="chat-message__user font-semibold">{msg.user}</span>
                    <span className="chat-message__time">{msg.time}</span>
                    <p className="chat-message__text">{msg.text}</p>
                  </div>
                ))}
              </div>
              <form className="chat-panel__input-area" onSubmit={handleSendChat}>
                <input
                  type="text"
                  placeholder="Send message to live room..."
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  className="input chat-input"
                />
                <button type="submit" className="btn btn--primary btn--icon chat-send-btn">
                  <Send size={16} />
                </button>
              </form>
            </section>

            {/* Live Q&A */}
            <section className="webinar-section card card--flat qa-panel">
              <h3 className="webinar-section__title">Live Q&A Forum</h3>
              <p className="webinar-section__desc">Upvote student questions. Host will answer highest voted queries at the end.</p>
              
              <div className="questions-list">
                {questions.map((q) => (
                  <div key={q.id} className="question-card card card--flat border-slate-100">
                    <div className="question-card__body">
                      <p className="question-text">{q.text}</p>
                      {q.answered && (
                        <span className="badge badge--success mt-2">Answered Live</span>
                      )}
                    </div>
                    <button 
                      className="btn btn--ghost btn--sm question-upvote-btn"
                      onClick={() => handleUpvote(q.id)}
                    >
                      <ThumbsUp size={12} />
                      <span>Upvote ({q.upvotes})</span>
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Host & Action Sticky widgets */}
          <div className="webinar-layout__sidebar">
            <div className="webinar-action-card card glass">
              <div className="webinar-action-card__status">
                {isRegistered ? (
                  <div className="status-banner status-banner--registered">
                    <CheckCircle2 size={16} />
                    <span>You are registered!</span>
                  </div>
                ) : (
                  <div className="status-banner status-banner--open">
                    <Tv size={16} />
                    <span>Registrations Open</span>
                  </div>
                )}
              </div>

              <div className="divider"></div>

              <div className="webinar-action-card__details">
                <div className="detail-row">
                  <span className="label">Access Fee</span>
                  <span className="val font-bold">
                    {webinar.price === 0 ? 'FREE' : formatPrice(webinar.price)}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="label">Event Platform</span>
                  <span className="val">CareerVerse Live Room</span>
                </div>
                <div className="detail-row">
                  <span className="label">Duration</span>
                  <span className="val">{webinar.duration} Minutes</span>
                </div>
              </div>

              <button 
                className={`btn btn--primary btn--full mt-4 ${isRegistered ? 'registered' : ''}`}
                onClick={handleRegister}
              >
                {isRegistered ? 'Registered ✓' : 'Register for Session'}
              </button>

              <button className="btn btn--secondary btn--full mt-2" onClick={handleShare}>
                <Share2 size={16} />
                <span>{copied ? 'Copied Link!' : 'Share Event'}</span>
              </button>
            </div>

            {/* Host profile preview */}
            {consultant && (
              <div className="webinar-host-card card mt-4">
                <h4 className="title">Session Mentor</h4>
                <div className="profile-row">
                  <div className="avatar" style={{ backgroundColor: consultant.color }}>
                    {consultant.initials}
                  </div>
                  <div>
                    <h5>{consultant.name}</h5>
                    <p>{consultant.title}</p>
                  </div>
                </div>
                <p className="bio-summary">{consultant.bio.slice(0, 100)}...</p>
                <Link to={`/consultant/${consultant.id}`} className="btn btn--ghost btn--full btn--sm mt-2">
                  View Full Profile
                </Link>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
