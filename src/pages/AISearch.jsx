import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  Check, 
  GraduationCap, 
  BookOpen, 
  User, 
  Heart, 
  Target 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { classOptions, streamOptions, interestOptions, goalSuggestions } from '../data/searchOptions';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import './AISearch.css';

export default function AISearch() {
  const navigate = useNavigate();
  const { setSearchPreferences } = useApp();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [classLevel, setClassLevel] = useState('');
  const [stream, setStream] = useState('');
  const [age, setAge] = useState(16);
  const [gender, setGender] = useState('');
  const [interests, setInterests] = useState([]);
  const [goals, setGoals] = useState('');

  const handleClassSelect = (val) => {
    setClassLevel(val);
    setStream(''); // Reset stream when class changes
  };

  const handleInterestToggle = (val) => {
    setInterests(prev =>
      prev.includes(val) ? prev.filter(x => x !== val) : [...prev, val]
    );
  };

  const handleSuggestionClick = (val) => {
    setGoals(prev => {
      const trimmed = prev.trim();
      if (!trimmed) return val;
      if (trimmed.includes(val)) return prev;
      return `${trimmed}, ${val}`;
    });
  };

  const handleNext = () => {
    if (currentStep === 1 && !classLevel) {
      alert('Please select your current education level.');
      return;
    }
    if (currentStep === 2 && !stream && streamOptions[classLevel]?.length > 0) {
      alert('Please select your stream.');
      return;
    }
    if (currentStep === 3 && !gender) {
      alert('Please select your gender.');
      return;
    }
    if (currentStep === 4 && interests.length < 2) {
      alert('Please select at least 2 interests.');
      return;
    }
    setCurrentStep(prev => prev + 1);
  };

  const handleBack = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!goals.trim()) {
      alert('Please enter or select at least one career goal.');
      return;
    }

    setIsSubmitting(true);

    const preferences = {
      classLevel,
      stream,
      age,
      gender,
      interests,
      goals
    };

    // Save preferences
    setSearchPreferences(preferences);

    // Simulate AI search computation
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/search-results');
    }, 2200);
  };

  const stepsList = [
    { num: 1, name: 'Education', icon: <GraduationCap size={16} /> },
    { num: 2, name: 'Stream', icon: <BookOpen size={16} /> },
    { num: 3, name: 'About You', icon: <User size={16} /> },
    { num: 4, name: 'Interests', icon: <Heart size={16} /> },
    { num: 5, name: 'Goals', icon: <Target size={16} /> }
  ];

  return (
    <div className="ai-search-page">
      <Navbar />

      <main className="container container--narrow section">
        {isSubmitting ? (
          <div className="ai-loader card text-center glass">
            <div className="ai-loader__glow"></div>
            <div className="ai-loader__spinner-container">
              <div className="ai-loader__pulse animate-pulse"></div>
              <Sparkles className="ai-loader__icon animate-spin" size={48} />
            </div>
            <h2 className="ai-loader__title">CareerVerse AI Match Engine</h2>
            <p className="ai-loader__text">Analyzing your stream, interests, and career goals to compute alignment indexes against 200+ certified counselors...</p>
            <div className="ai-loader__progress-bar">
              <div className="ai-loader__progress-fill"></div>
            </div>
          </div>
        ) : (
          <div className="wizard card glass">
            {/* Header */}
            <div className="wizard__header text-center">
              <div className="section__badge">
                <Sparkles size={14} />
                <span>AI Recommendation Wizard</span>
              </div>
              <h2 className="wizard__title">Find Your Perfect Mentor</h2>
              <p className="wizard__subtitle">Complete these 5 quick details to calculate compatibility matching indexes.</p>
            </div>

            {/* Stepper */}
            <div className="stepper">
              {stepsList.map((step) => {
                const isActive = currentStep === step.num;
                const isCompleted = currentStep > step.num;
                return (
                  <div key={step.num} className={`stepper__step ${isActive ? 'stepper__step--active' : ''} ${isCompleted ? 'stepper__step--completed' : ''}`}>
                    <div className="stepper__indicator">
                      {isCompleted ? <Check size={14} /> : step.icon}
                    </div>
                    <span className="stepper__name">{step.name}</span>
                  </div>
                );
              })}
              <div 
                className="stepper__progress-line" 
                style={{ width: `${((currentStep - 1) / 4) * 100}%` }}
              ></div>
            </div>

            {/* Steps Container */}
            <div className="wizard__content">
              {/* Step 1: Education */}
              {currentStep === 1 && (
                <div className="wizard-step animate-fade-in-up">
                  <h3 className="wizard-step__title">What is your current education level?</h3>
                  <p className="wizard-step__desc">We will tailor your recommendations and target filters based on this selection.</p>
                  
                  <div className="wizard-step__options grid grid--3">
                    {classOptions.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        className={`wizard-step__option-card card text-center ${classLevel === opt.value ? 'wizard-step__option-card--active' : ''}`}
                        onClick={() => handleClassSelect(opt.value)}
                      >
                        <span className="wizard-step__option-emoji">{opt.icon}</span>
                        <h4>{opt.label}</h4>
                        <p>{opt.description}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Stream */}
              {currentStep === 2 && (
                <div className="wizard-step animate-fade-in-up">
                  <h3 className="wizard-step__title">What is your current or intended stream?</h3>
                  <p className="wizard-step__desc">Helps align the academic specialization index of your match profile.</p>

                  <div className="wizard-step__pills-container">
                    {streamOptions[classLevel]?.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        className={`pill pill--interactive pill--lg ${stream === opt.value ? 'pill--active' : ''}`}
                        onClick={() => setStream(opt.value)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: About You */}
              {currentStep === 3 && (
                <div className="wizard-step animate-fade-in-up">
                  <h3 className="wizard-step__title">Tell us a little about yourself</h3>
                  <p className="wizard-step__desc">Basic details to refine age-alignment metrics and guidance methodologies.</p>

                  <div className="wizard-step__form">
                    <div className="input-group">
                      <div className="flex justify-between items-center">
                        <label htmlFor="age-slider">Your Age</label>
                        <span className="wizard-step__slider-value">{age} years old</span>
                      </div>
                      <input 
                        id="age-slider"
                        type="range" 
                        min="14" 
                        max="30" 
                        value={age} 
                        onChange={(e) => setAge(parseInt(e.target.value, 10))}
                        className="wizard-step__slider"
                      />
                      <div className="flex justify-between text-xs text-muted">
                        <span>14 Yrs</span>
                        <span>30 Yrs</span>
                      </div>
                    </div>

                    <div className="input-group">
                      <label>Gender Identification</label>
                      <div className="wizard-step__gender-grid">
                        {['Male', 'Female', 'Non-Binary', 'Prefer not to say'].map((gen) => (
                          <button
                            key={gen}
                            type="button"
                            className={`btn btn--sm ${gender === gen ? 'btn--primary' : 'btn--secondary'} gender-btn`}
                            onClick={() => setGender(gen)}
                          >
                            {gen}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Interests */}
              {currentStep === 4 && (
                <div className="wizard-step animate-fade-in-up">
                  <h3 className="wizard-step__title">What subjects or areas excite you?</h3>
                  <p className="wizard-step__desc">Select at least 2 interests to calculate overlap ratios with consultant expertise areas.</p>

                  <div className="wizard-step__interests-grid">
                    {interestOptions.map((opt) => {
                      const isSelected = interests.includes(opt.value);
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          className={`wizard-step__interest-pill ${isSelected ? 'wizard-step__interest-pill--selected' : ''}`}
                          onClick={() => handleInterestToggle(opt.value)}
                        >
                          <span className="emoji">{opt.emoji}</span>
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="wizard-step__counter text-center">
                    <span className={`badge ${interests.length >= 2 ? 'badge--success' : 'badge--warning'}`}>
                      {interests.length} / 2 selected
                    </span>
                  </div>
                </div>
              )}

              {/* Step 5: Goals */}
              {currentStep === 5 && (
                <form className="wizard-step animate-fade-in-up" onSubmit={handleSubmit}>
                  <h3 className="wizard-step__title">What is your target career goal?</h3>
                  <p className="wizard-step__desc">Describe what you want to achieve or pick suggestions to customize search scores.</p>

                  <div className="input-group">
                    <label htmlFor="goals-textarea">Describe Your Goal</label>
                    <textarea
                      id="goals-textarea"
                      placeholder="e.g., Get admission in Top US colleges for Computer Science or clear JEE Main with high ranks."
                      value={goals}
                      onChange={(e) => setGoals(e.target.value)}
                      className="input wizard-step__textarea"
                      rows="3"
                      required
                    ></textarea>
                  </div>

                  <div className="wizard-step__suggestions">
                    <p className="font-semibold text-sm">Suggested target milestones:</p>
                    <div className="wizard-step__suggestions-list">
                      {goalSuggestions.slice(0, 10).map((opt, i) => (
                        <button
                          key={i}
                          type="button"
                          className="tag tag--interactive"
                          onClick={() => handleSuggestionClick(opt)}
                        >
                          + {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* Footer Navigation */}
            <div className="wizard__footer">
              {currentStep > 1 ? (
                <button type="button" className="btn btn--secondary" onClick={handleBack}>
                  <ArrowLeft size={16} />
                  <span>Back</span>
                </button>
              ) : (
                <div></div> // empty spacer
              )}

              {currentStep < 5 ? (
                <button type="button" className="btn btn--primary" onClick={handleNext}>
                  <span>Continue</span>
                  <ArrowRight size={16} />
                </button>
              ) : (
                <button type="submit" className="btn btn--primary" onClick={handleSubmit}>
                  <Sparkles size={16} />
                  <span>Find My Matches</span>
                </button>
              )}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
