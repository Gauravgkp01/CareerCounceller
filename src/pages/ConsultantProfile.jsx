import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  BadgeCheck, 
  Star, 
  Users, 
  Briefcase, 
  Globe, 
  Heart, 
  MessageSquare, 
  Calendar, 
  Award, 
  BookOpen, 
  ChevronRight, 
  ThumbsUp, 
  Quote, 
  ShieldCheck,
  Video,
  Phone,
  ArrowLeft
} from 'lucide-react';
import { consultants } from '../data/consultants';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../utils/helpers';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import './ConsultantProfile.css';

export default function ConsultantProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleSaveConsultant, savedConsultants } = useApp();
  const [activeTab, setActiveTab] = useState('about'); // 'about', 'reviews', 'schedule'

  const consultant = consultants.find(c => c.id === parseInt(id, 10));

  if (!consultant) {
    return (
      <div className="profile-error-page">
        <Navbar />
        <div className="container text-center section">
          <h2>Consultant Not Found</h2>
          <p>The profile you are looking for does not exist or has been deactivated.</p>
          <Link to="/search-results" className="btn btn--primary btn--sm">
            Back to Search
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const {
    name,
    title,
    initials,
    color,
    verified,
    experience,
    specializations,
    bio,
    education,
    certifications,
    languages,
    rating,
    reviewCount,
    studentsMentored,
    sessionFee,
    responseTime,
    successRate,
    portfolio,
    reviews,
    successStories
  } = consultant;

  const isSaved = savedConsultants.includes(consultant.id);

  const handleSave = () => {
    toggleSaveConsultant(consultant.id);
  };

  const handleBook = () => {
    navigate(`/booking/${consultant.id}`);
  };

  return (
    <div className="consultant-profile-page">
      <Navbar />

      <main className="container section">
        {/* Back Link */}
        <div className="profile-back-link">
          <Link to="/search-results" className="flex items-center gap-1 text-muted">
            <ArrowLeft size={16} />
            <span>Back to Search</span>
          </Link>
        </div>

        {/* Hero Section */}
        <div className="profile-hero card">
          <div 
            className="profile-hero__banner" 
            style={{ background: `linear-gradient(135deg, ${color} 0%, var(--primary-900) 100%)` }}
          ></div>
          <div className="profile-hero__info-container">
            <div 
              className="profile-hero__avatar" 
              style={{ backgroundColor: color }}
            >
              {initials}
            </div>
            <div className="profile-hero__details">
              <div className="profile-hero__name-row">
                <h1 className="profile-hero__name">{name}</h1>
                {verified && (
                  <span className="verified-badge" title="Verified Consultant">
                    <BadgeCheck size={20} />
                    <span>Verified</span>
                  </span>
                )}
              </div>
              <p className="profile-hero__title">{title}</p>
              <div className="profile-hero__specs">
                {specializations.map((spec, i) => (
                  <span key={i} className="tag">{spec}</span>
                ))}
              </div>
              
              {/* Quick stats */}
              <div className="profile-hero__stats">
                <div className="profile-hero__stat">
                  <Star className="star star--filled" size={16} />
                  <span className="font-semibold">{rating.toFixed(1)}</span>
                  <span className="text-muted">({reviewCount} reviews)</span>
                </div>
                <div className="profile-hero__stat">
                  <Users size={16} />
                  <span className="font-semibold">{studentsMentored}+</span>
                  <span className="text-muted">Students Mentored</span>
                </div>
                <div className="profile-hero__stat">
                  <Briefcase size={16} />
                  <span className="font-semibold">{experience} Years</span>
                  <span className="text-muted">Experience</span>
                </div>
                <div className="profile-hero__stat">
                  <MessageSquare size={16} />
                  <span className="font-semibold">{responseTime}</span>
                  <span className="text-muted">Response</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="profile-layout">
          {/* Main content column */}
          <div className="profile-layout__main">
            {/* Navigation Tabs */}
            <div className="profile-tabs">
              <button 
                className={`profile-tab ${activeTab === 'about' ? 'profile-tab--active' : ''}`}
                onClick={() => setActiveTab('about')}
              >
                About & Experience
              </button>
              <button 
                className={`profile-tab ${activeTab === 'reviews' ? 'profile-tab--active' : ''}`}
                onClick={() => setActiveTab('reviews')}
              >
                Student Reviews ({reviewCount})
              </button>
              <button 
                className={`profile-tab ${activeTab === 'schedule' ? 'profile-tab--active' : ''}`}
                onClick={() => setActiveTab('schedule')}
              >
                Success Stories
              </button>
            </div>

            {/* Tab: About */}
            {activeTab === 'about' && (
              <div className="profile-content animate-fade-in">
                {/* Bio */}
                <section className="profile-section card card--flat">
                  <h2 className="profile-section__title">Biography</h2>
                  <p className="profile-section__bio">{bio}</p>
                </section>

                {/* Education */}
                <section className="profile-section card card--flat">
                  <h2 className="profile-section__title">Education</h2>
                  <div className="timeline">
                    {education.map((edu, i) => (
                      <div key={i} className="timeline__item">
                        <div className="timeline__marker">
                          <BookOpen size={16} />
                        </div>
                        <div className="timeline__content">
                          <span className="timeline__year">{edu.year}</span>
                          <h3 className="timeline__title">{edu.degree}</h3>
                          <p className="timeline__institution">{edu.institution}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Certifications */}
                <section className="profile-section card card--flat">
                  <h2 className="profile-section__title">Certifications</h2>
                  <div className="certifications-grid">
                    {certifications.map((cert, i) => (
                      <div key={i} className="cert-badge">
                        <Award size={18} />
                        <span>{cert}</span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Portfolio / Publications */}
                {portfolio && portfolio.length > 0 && (
                  <section className="profile-section card card--flat">
                    <h2 className="profile-section__title">Portfolio & Achievements</h2>
                    <div className="grid grid--2">
                      {portfolio.map((item, i) => (
                        <div key={i} className="portfolio-item card card--flat border-slate-100">
                          <h3 className="font-semibold text-base mb-1">{item.title}</h3>
                          <p className="text-sm">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            )}

            {/* Tab: Reviews */}
            {activeTab === 'reviews' && (
              <div className="profile-content animate-fade-in">
                <section className="profile-section card card--flat">
                  <h2 className="profile-section__title">Student Feedbacks</h2>

                  {/* Star Distribution Summary */}
                  <div className="reviews-summary">
                    <div className="reviews-summary__score-box">
                      <h3>{rating.toFixed(1)}</h3>
                      <div className="star-rating">
                        <Star className="star star--filled" size={20} />
                      </div>
                      <p>{reviewCount} ratings</p>
                    </div>

                    <div className="reviews-summary__bars">
                      {[
                        { stars: 5, pct: 85 },
                        { stars: 4, pct: 10 },
                        { stars: 3, pct: 4 },
                        { stars: 2, pct: 1 },
                        { stars: 1, pct: 0 }
                      ].map((bar) => (
                        <div key={bar.stars} className="reviews-summary__bar-row">
                          <span>{bar.stars} ★</span>
                          <div className="reviews-summary__bar-bg">
                            <div className="reviews-summary__bar-fill" style={{ width: `${bar.pct}%` }}></div>
                          </div>
                          <span>{bar.pct}%</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Reviews List */}
                  <div className="reviews-list">
                    {reviews.map((rev, i) => (
                      <div key={i} className="review-card">
                        <div className="review-card__header">
                          <div className="review-card__user">
                            <div className="review-card__avatar-placeholder">
                              {rev.name.charAt(0)}
                            </div>
                            <div>
                              <h4>{rev.name}</h4>
                              <span className="review-card__date">{rev.date}</span>
                            </div>
                          </div>
                          <div className="review-card__stars">
                            {Array.from({ length: 5 }).map((_, s) => (
                              <Star 
                                key={s} 
                                className={`star ${s < rev.rating ? 'star--filled' : ''}`} 
                                size={14} 
                              />
                            ))}
                          </div>
                        </div>
                        <p className="review-card__text">"{rev.text}"</p>
                        <div className="review-card__helpful">
                          <button className="btn btn--ghost btn--sm review-card__helpful-btn">
                            <ThumbsUp size={12} />
                            <span>Helpful (12)</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* Tab: Success Stories */}
            {activeTab === 'schedule' && (
              <div className="profile-content animate-fade-in">
                <section className="profile-section card card--flat">
                  <h2 className="profile-section__title">Success Stories & Case Profiles</h2>
                  <p className="profile-section__desc">Outcome tracks verified through the CareerVerse achievement network.</p>

                  <div className="success-stories-grid grid grid--2">
                    {successStories.map((story, i) => (
                      <div key={i} className="story-card card border-slate-100">
                        <div className="story-card__badge">
                          <Award size={14} />
                          <span>Class of {story.year}</span>
                        </div>
                        <h4 className="story-card__student">{story.student}</h4>
                        <div className="divider"></div>
                        <div className="story-card__milestones">
                          <div className="story-card__milestone story-card__milestone--before">
                            <span>Before Counseling</span>
                            <p>{story.before}</p>
                          </div>
                          <div className="story-card__arrow">
                            <ChevronRight size={18} />
                          </div>
                          <div className="story-card__milestone story-card__milestone--after">
                            <span>Verified Outcome</span>
                            <p>{story.after}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}
          </div>

          {/* Sticky Sidebar */}
          <div className="profile-layout__sidebar">
            <div className="booking-sticky-card card glass">
              <div className="booking-sticky-card__price-row">
                <span className="label">Session Fee</span>
                <span className="value">{formatPrice(sessionFee)}</span>
              </div>

              <div className="divider"></div>

              <div className="booking-sticky-card__features">
                <div className="feature-item">
                  <Video size={18} />
                  <span>Interactive 1-on-1 Video Session</span>
                </div>
                <div className="feature-item">
                  <Phone size={18} />
                  <span>High-Quality Audio Call Option</span>
                </div>
                <div className="feature-item">
                  <ShieldCheck size={18} />
                  <span>Verified Escrow Secure Checkout</span>
                </div>
                <div className="feature-item">
                  <Globe size={18} />
                  <span>Languages: {languages.join(', ')}</span>
                </div>
              </div>

              <button className="btn btn--primary btn--full mt-4" onClick={handleBook}>
                <Calendar size={18} />
                <span>Book 1-on-1 Session</span>
              </button>

              <div className="booking-sticky-card__actions mt-3">
                <button 
                  className={`btn btn--secondary flex-1 justify-center ${isSaved ? 'saved' : ''}`}
                  onClick={handleSave}
                >
                  <Heart size={16} fill={isSaved ? "currentColor" : "none"} />
                  <span>{isSaved ? 'Saved' : 'Save Profile'}</span>
                </button>
                <button className="btn btn--secondary" aria-label="Message consultant">
                  <MessageSquare size={16} />
                </button>
              </div>

              <div className="booking-sticky-card__guarantee text-center mt-4">
                <p>100% Satisfaction Guarantee. Refund available if requested within 24 hours of call completion.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Sticky CTA Bar */}
      <div className="mobile-cta-bar glass">
        <div className="mobile-cta-bar__container container">
          <div className="mobile-cta-bar__price">
            <span className="label">Session Fee</span>
            <span className="value">{formatPrice(sessionFee)}</span>
          </div>
          <button className="btn btn--primary" onClick={handleBook}>
            Book Call
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
