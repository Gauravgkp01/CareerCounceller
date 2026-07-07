import { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  Search, 
  Calendar, 
  TrendingUp, 
  Users, 
  Award, 
  Star, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  MessageSquare,
  BadgeCheck,
  Video,
  GraduationCap
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { consultants } from '../data/consultants';
import { webinars } from '../data/webinars';
import { testimonials } from '../data/testimonials';
import { formatPrice, formatDate, formatTime } from '../utils/helpers';
import { useApp } from '../context/AppContext';
import './Landing.css';

export default function Landing() {
  const navigate = useNavigate();
  const { toggleSaveConsultant, savedConsultants } = useApp();
  const featuredRowRef = useRef(null);

  const handleScroll = (direction) => {
    if (featuredRowRef.current) {
      const scrollAmount = 340; // Card width + gap
      featuredRowRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleBook = (id) => {
    navigate(`/booking/${id}`);
  };

  return (
    <div className="landing-page">
      <Navbar />

      {/* Hero Section */}
      <header className="hero section">
        <div className="hero__background-glow"></div>
        <div className="container hero__container">
          <div className="hero__content animate-slide-left">
            <div className="hero__badge animate-pulse">
              <Sparkles size={16} />
              <span>AI-Powered Career Guidance</span>
            </div>
            <h1 className="hero__title">
              Discover Your <br />
              <span className="gradient-text">Career Path</span>
            </h1>
            <p className="hero__description">
              Connect with India's top verified career consultants for personal mentoring. Get custom AI-matched career recommendation paths for Class 10, Class 12, and Graduate students.
            </p>
            <div className="hero__actions">
              <Link to="/ai-search" className="btn btn--primary btn--lg hero__btn--ai">
                <Sparkles size={20} />
                <span>AI Career Search</span>
              </Link>
              <Link to="/search-results" className="btn btn--secondary btn--lg">
                <span>Find a Consultant</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="hero__stats animate-slide-right">
            <div className="hero__stat-card glass glass--dark animate-float">
              <div className="hero__stat-icon hero__stat-icon--students">
                <Users size={24} />
              </div>
              <div className="hero__stat-info">
                <h3>5,000+</h3>
                <p>Students Guided</p>
              </div>
            </div>

            <div className="hero__stat-card glass glass--dark animate-float animate-delay-2">
              <div className="hero__stat-icon hero__stat-icon--consultants">
                <BadgeCheck size={24} />
              </div>
              <div className="hero__stat-info">
                <h3>200+</h3>
                <p>Verified Consultants</p>
              </div>
            </div>

            <div className="hero__stat-card glass glass--dark animate-float animate-delay-4">
              <div className="hero__stat-icon hero__stat-icon--satisfaction">
                <Star size={24} />
              </div>
              <div className="hero__stat-info">
                <h3>98%</h3>
                <p>Satisfaction Rate</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Featured Consultants */}
      <section className="section featured-section">
        <div className="container">
          <div className="featured-section__header">
            <div className="flex justify-between items-end">
              <div>
                <span className="section__badge">⭐ Top Rated</span>
                <h2 className="section__title">Featured Consultants</h2>
                <p className="section__subtitle text-start margin-0">Expert counselors with top ratings ready to guide you</p>
              </div>
              <div className="featured-section__nav">
                <button className="btn btn--secondary btn--icon" onClick={() => handleScroll('left')} aria-label="Previous">
                  <ChevronLeft size={20} />
                </button>
                <button className="btn btn--secondary btn--icon" onClick={() => handleScroll('right')} aria-label="Next">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>

          <div className="featured-section__row" ref={featuredRowRef}>
            {consultants.slice(0, 6).map((consultant) => (
              <div key={consultant.id} className="featured-section__card-wrapper">
                <div className="featured-card card">
                  <Link to={`/consultant/${consultant.id}`} className="featured-card__link">
                    <div className="featured-card__header">
                      <div className="featured-card__avatar" style={{ backgroundColor: consultant.color }}>
                        {consultant.initials}
                      </div>
                      <div>
                        <h3 className="featured-card__name">
                          {consultant.name}
                          {consultant.verified && <BadgeCheck className="verified-badge-svg" size={16} />}
                        </h3>
                        <p className="featured-card__title">{consultant.title}</p>
                      </div>
                    </div>
                    <div className="featured-card__body">
                      <div className="featured-card__rating">
                        <Star className="star star--filled" size={14} />
                        <span>{consultant.rating.toFixed(1)}</span>
                        <span className="featured-card__reviews">({consultant.reviewCount} reviews)</span>
                      </div>
                      <div className="featured-card__specs">
                        {consultant.specializations.slice(0, 2).map((spec, i) => (
                          <span key={i} className="tag">{spec}</span>
                        ))}
                      </div>
                    </div>
                  </Link>
                  <div className="featured-card__footer">
                    <span className="featured-card__fee">{formatPrice(consultant.sessionFee)}</span>
                    <button className="btn btn--primary btn--sm" onClick={() => handleBook(consultant.id)}>
                      Book Call
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="section how-it-works bg-slate-50">
        <div className="container">
          <div className="section__header">
            <span className="section__badge">✨ Simple Process</span>
            <h2 className="section__title">How CareerVerse Works</h2>
            <p className="section__subtitle">Three simple steps to secure your academic and professional future</p>
          </div>

          <div className="how-it-works__grid grid grid--3">
            <div className="how-it-works__step card card--flat text-center">
              <div className="how-it-works__step-number">1</div>
              <div className="how-it-works__step-icon-container">
                <Search size={32} />
              </div>
              <h3>AI Career Search</h3>
              <p>Answer a few simple questions about your stream, interests, and academic level to get ranked matches.</p>
            </div>

            <div className="how-it-works__step card card--flat text-center">
              <div className="how-it-works__step-number">2</div>
              <div className="how-it-works__step-icon-container">
                <Calendar size={32} />
              </div>
              <h3>Book a Call</h3>
              <p>Choose an available date and time slot. Schedule a direct video or audio session in under two minutes.</p>
            </div>

            <div className="how-it-works__step card card--flat text-center">
              <div className="how-it-works__step-number">3</div>
              <div className="how-it-works__step-icon-container">
                <TrendingUp size={32} />
              </div>
              <h3>Accelerate Growth</h3>
              <p>Connect live with your expert consultant, get custom advice, and unlock your visual career roadmap.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Live Webinars */}
      <section className="section webinars-section">
        <div className="container">
          <div className="section__header">
            <span className="section__badge">🎥 Live Events</span>
            <h2 className="section__title">Upcoming Career Webinars</h2>
            <p className="section__subtitle">Join interactive, live group workshops hosted by leading industry experts</p>
          </div>

          <div className="grid grid--3">
            {webinars.slice(0, 3).map((webinar) => (
              <div key={webinar.id} className="webinar-card card">
                <div 
                  className="webinar-card__cover" 
                  style={{ background: webinar.coverGradient }}
                >
                  <div className="webinar-card__badge">{webinar.category}</div>
                </div>
                <div className="webinar-card__body">
                  <div className="webinar-card__time">
                    <Clock size={14} />
                    <span>{formatDate(webinar.date)} • {formatTime(webinar.time)}</span>
                  </div>
                  <h3 className="webinar-card__title">
                    <Link to={`/webinar/${webinar.id}`}>{webinar.title}</Link>
                  </h3>
                  <div className="webinar-card__consultant">
                    <div 
                      className="webinar-card__consultant-avatar" 
                      style={{ backgroundColor: webinar.consultantColor }}
                    >
                      {webinar.consultantInitials}
                    </div>
                    <span>{webinar.consultantName}</span>
                  </div>
                </div>
                <div className="webinar-card__footer">
                  <div className="webinar-card__price">
                    {webinar.price === 0 ? (
                      <span className="badge badge--success">FREE</span>
                    ) : (
                      <span className="webinar-card__price-value">{formatPrice(webinar.price)}</span>
                    )}
                  </div>
                  <Link to={`/webinar/${webinar.id}`} className="btn btn--secondary btn--sm">
                    <span>Details</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center webinars-section__more">
            <Link to="/webinars" className="btn btn--secondary">
              <span>View All Webinars</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="section testimonials-section bg-slate-50">
        <div className="container">
          <div className="section__header">
            <span className="section__badge">💬 Success Stories</span>
            <h2 className="section__title">Hear from Our Alumni</h2>
            <p className="section__subtitle">Real outcomes from students who unlocked their potential through CareerVerse</p>
          </div>

          <div className="grid grid--2">
            {testimonials.slice(0, 4).map((test) => (
              <div key={test.id} className="testimonial-card card card--flat">
                <div className="testimonial-card__header">
                  <div className="testimonial-card__student">
                    <div 
                      className="testimonial-card__student-avatar"
                      style={{ backgroundColor: test.color || '#6366f1' }}
                    >
                      {test.initials}
                    </div>
                    <div>
                      <h3 className="testimonial-card__student-name">{test.name}</h3>
                      <p className="testimonial-card__student-class">{test.class}</p>
                    </div>
                  </div>
                  <div className="testimonial-card__rating">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="star star--filled" size={14} />
                    ))}
                  </div>
                </div>
                <p className="testimonial-card__text">"{test.text}"</p>
                <div className="testimonial-card__footer">
                  <div className="testimonial-card__outcome-badge">
                    <Award size={14} />
                    <span>{test.outcome}</span>
                  </div>
                  <span className="testimonial-card__mentor">Consultant: {test.consultant}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-section__card glass glass--dark text-center">
            <div className="cta-section__glow"></div>
            <h2>Shape Your Future Today</h2>
            <p>Get instant matching with consultants specializing in stream selection, exam prep, and college admissions.</p>
            <div className="cta-section__actions">
              <Link to="/ai-search" className="btn btn--primary btn--lg">
                <Sparkles size={20} />
                <span>Start AI Career Search</span>
              </Link>
              <Link to="/search-results" className="btn btn--secondary btn--lg">
                <span>Browse Consultants</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
