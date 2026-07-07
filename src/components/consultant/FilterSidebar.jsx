import { useState } from 'react';
import { Star, ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { languageOptions, specializationOptions } from '../../data/searchOptions';
import './FilterSidebar.css';

export default function FilterSidebar({ filters, onFilterChange, onReset }) {
  const [collapsedSections, setCollapsedSections] = useState({
    price: false,
    rating: false,
    experience: false,
    languages: false,
    availability: false,
    specializations: false,
  });

  const toggleSection = (section) => {
    setCollapsedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handlePriceChange = (field, val) => {
    const numVal = val === '' ? '' : parseInt(val, 10);
    onFilterChange({
      ...filters,
      price: {
        ...filters.price,
        [field]: numVal
      }
    });
  };

  const handleRatingChange = (ratingVal) => {
    onFilterChange({
      ...filters,
      rating: filters.rating === ratingVal ? 0 : ratingVal
    });
  };

  const handleExperienceChange = (expRange) => {
    onFilterChange({
      ...filters,
      experience: filters.experience === expRange ? '' : expRange
    });
  };

  const handleCheckboxChange = (field, item) => {
    const list = filters[field] || [];
    const newList = list.includes(item)
      ? list.filter(x => x !== item)
      : [...list, item];
    onFilterChange({
      ...filters,
      [field]: newList
    });
  };

  const handleAvailabilityChange = (mode) => {
    onFilterChange({
      ...filters,
      availability: filters.availability === mode ? '' : mode
    });
  };

  return (
    <aside className="filter-sidebar glass animate-fade-in">
      <div className="filter-sidebar__header">
        <h3 className="filter-sidebar__title">Filters</h3>
        <button className="filter-sidebar__reset btn btn--ghost btn--sm" onClick={onReset}>
          <RotateCcw size={14} />
          <span>Reset</span>
        </button>
      </div>

      <div className="filter-sidebar__content">
        {/* Price Section */}
        <div className="filter-sidebar__section">
          <button className="filter-sidebar__section-toggle" onClick={() => toggleSection('price')}>
            <span>Price Range (₹)</span>
            {collapsedSections.price ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
          </button>
          {!collapsedSections.price && (
            <div className="filter-sidebar__section-content">
              <div className="filter-sidebar__price-inputs">
                <div className="input-group">
                  <label htmlFor="min-price">Min</label>
                  <input
                    id="min-price"
                    type="number"
                    placeholder="0"
                    value={filters.price.min}
                    onChange={(e) => handlePriceChange('min', e.target.value)}
                    className="input input--sm"
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="max-price">Max</label>
                  <input
                    id="max-price"
                    type="number"
                    placeholder="5000"
                    value={filters.price.max}
                    onChange={(e) => handlePriceChange('max', e.target.value)}
                    className="input input--sm"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Rating Section */}
        <div className="filter-sidebar__section">
          <button className="filter-sidebar__section-toggle" onClick={() => toggleSection('rating')}>
            <span>Minimum Rating</span>
            {collapsedSections.rating ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
          </button>
          {!collapsedSections.rating && (
            <div className="filter-sidebar__section-content">
              <div className="filter-sidebar__ratings">
                {[5, 4, 3].map((stars) => (
                  <button
                    key={stars}
                    className={`filter-sidebar__rating-row ${filters.rating === stars ? 'filter-sidebar__rating-row--active' : ''}`}
                    onClick={() => handleRatingChange(stars)}
                  >
                    <div className="star-rating">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`star ${i < stars ? 'star--filled' : ''}`}
                          size={16}
                        />
                      ))}
                    </div>
                    <span>{stars === 5 ? '5 Stars' : `${stars}+ Stars`}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Experience Section */}
        <div className="filter-sidebar__section">
          <button className="filter-sidebar__section-toggle" onClick={() => toggleSection('experience')}>
            <span>Experience (Years)</span>
            {collapsedSections.experience ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
          </button>
          {!collapsedSections.experience && (
            <div className="filter-sidebar__section-content">
              <div className="filter-sidebar__experience-grid">
                {[
                  { label: '0-5 Yrs', value: '0-5' },
                  { label: '5-10 Yrs', value: '5-10' },
                  { label: '10-15 Yrs', value: '10-15' },
                  { label: '15+ Yrs', value: '15+' },
                ].map((range) => (
                  <button
                    key={range.value}
                    className={`btn btn--sm ${filters.experience === range.value ? 'btn--primary' : 'btn--secondary'} filter-sidebar__exp-btn`}
                    onClick={() => handleExperienceChange(range.value)}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Specialization Section */}
        <div className="filter-sidebar__section">
          <button className="filter-sidebar__section-toggle" onClick={() => toggleSection('specializations')}>
            <span>Specialization</span>
            {collapsedSections.specializations ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
          </button>
          {!collapsedSections.specializations && (
            <div className="filter-sidebar__section-content filter-sidebar__section-content--scroll">
              <div className="filter-sidebar__checkbox-list">
                {specializationOptions.map((spec) => (
                  <label key={spec} className="filter-sidebar__checkbox-label">
                    <input
                      type="checkbox"
                      checked={(filters.specializations || []).includes(spec)}
                      onChange={() => handleCheckboxChange('specializations', spec)}
                      className="filter-sidebar__checkbox"
                    />
                    <span>{spec}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Language Section */}
        <div className="filter-sidebar__section">
          <button className="filter-sidebar__section-toggle" onClick={() => toggleSection('languages')}>
            <span>Languages</span>
            {collapsedSections.languages ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
          </button>
          {!collapsedSections.languages && (
            <div className="filter-sidebar__section-content filter-sidebar__section-content--scroll">
              <div className="filter-sidebar__checkbox-list">
                {languageOptions.map((lang) => (
                  <label key={lang} className="filter-sidebar__checkbox-label">
                    <input
                      type="checkbox"
                      checked={(filters.languages || []).includes(lang)}
                      onChange={() => handleCheckboxChange('languages', lang)}
                      className="filter-sidebar__checkbox"
                    />
                    <span>{lang}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Availability Section */}
        <div className="filter-sidebar__section">
          <button className="filter-sidebar__section-toggle" onClick={() => toggleSection('availability')}>
            <span>Availability</span>
            {collapsedSections.availability ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
          </button>
          {!collapsedSections.availability && (
            <div className="filter-sidebar__section-content">
              <div className="filter-sidebar__availability-options">
                {[
                  { label: 'Weekdays', value: 'weekdays' },
                  { label: 'Weekends', value: 'weekends' },
                  { label: 'Flexible', value: 'flexible' },
                ].map((option) => (
                  <button
                    key={option.value}
                    className={`btn btn--sm btn--full ${filters.availability === option.value ? 'btn--primary' : 'btn--secondary'} filter-sidebar__avail-btn`}
                    onClick={() => handleAvailabilityChange(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
