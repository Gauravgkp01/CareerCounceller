import { Link } from 'react-router-dom';
import { Star, Users, Briefcase, BadgeCheck, Heart, Globe } from 'lucide-react';
import { formatPrice } from '../../utils/helpers';
import './ConsultantCard.css';

export default function ConsultantCard({ consultant, onBook, onSave, isSaved }) {
  const {
    id,
    name,
    title,
    initials,
    color,
    verified,
    experience,
    specializations,
    rating,
    reviewCount,
    studentsMentored,
    sessionFee,
    languages,
    matchScore = 85 // default if not provided
  } = consultant;

  // SVG Circular progress math
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (matchScore / 100) * circumference;

  const handleSaveClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onSave && onSave(id);
  };

  const handleBookClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onBook && onBook(id);
  };

  return (
    <Link to={`/consultant/${id}`} className="consultant-card card animate-fade-in">
      <div className="consultant-card__header">
        {/* Avatar */}
        <div className="consultant-card__avatar-container">
          <div 
            className="consultant-card__avatar" 
            style={{ backgroundColor: color || '#6366f1' }}
          >
            {initials}
          </div>
          {verified && (
            <div className="consultant-card__verified" title="Verified Consultant">
              <BadgeCheck size={18} />
            </div>
          )}
        </div>

        {/* AI Match circle */}
        <div className="consultant-card__match" title={`AI Compatibility Match: ${matchScore}%`}>
          <div className="match-ring">
            <svg>
              <circle className="match-ring__bg" cx="27" cy="27" r={radius} />
              <circle 
                className="match-ring__progress" 
                cx="27" 
                cy="27" 
                r={radius} 
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
              />
            </svg>
            <div className="match-ring__label">{matchScore}%</div>
          </div>
          <span className="consultant-card__match-text">Match</span>
        </div>
      </div>

      <div className="consultant-card__body">
        <div className="consultant-card__info">
          <h3 className="consultant-card__name">
            {name}
          </h3>
          <p className="consultant-card__title">{title}</p>
        </div>

        {/* Rating */}
        <div className="consultant-card__rating">
          <div className="star-rating">
            <Star className="star star--filled" size={14} />
          </div>
          <span className="consultant-card__rating-val">{rating.toFixed(1)}</span>
          <span className="consultant-card__reviews">({reviewCount} reviews)</span>
        </div>

        {/* Specializations */}
        <div className="consultant-card__specs">
          {specializations.slice(0, 3).map((spec, i) => (
            <span key={i} className="tag">{spec}</span>
          ))}
          {specializations.length > 3 && (
            <span className="tag tag--more">+{specializations.length - 3} more</span>
          )}
        </div>

        <div className="divider"></div>

        {/* Stats Row */}
        <div className="consultant-card__stats">
          <div className="consultant-card__stat">
            <Briefcase size={16} />
            <span>{experience} Yrs Exp</span>
          </div>
          <div className="consultant-card__stat">
            <Users size={16} />
            <span>{studentsMentored}+ Students</span>
          </div>
        </div>

        {/* Languages */}
        <div className="consultant-card__languages">
          <Globe size={14} />
          <span>{languages.join(', ')}</span>
        </div>
      </div>

      <div className="consultant-card__footer">
        <div className="consultant-card__price-container">
          <span className="consultant-card__price-label">Session Fee</span>
          <span className="consultant-card__price">{formatPrice(sessionFee)}</span>
        </div>

        <div className="consultant-card__actions">
          <button 
            className={`btn btn--icon ${isSaved ? 'btn--secondary' : 'btn--ghost'} consultant-card__save-btn`}
            onClick={handleSaveClick}
            aria-label={isSaved ? "Unsave consultant" : "Save consultant"}
          >
            <Heart size={18} fill={isSaved ? "currentColor" : "none"} className={isSaved ? "text-error" : ""} />
          </button>
          <button 
            className="btn btn--primary btn--sm consultant-card__book-btn"
            onClick={handleBookClick}
          >
            Book Session
          </button>
        </div>
      </div>
    </Link>
  );
}
