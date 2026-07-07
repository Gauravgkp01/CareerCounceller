import { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Video, 
  Phone, 
  CreditCard, 
  Check, 
  ChevronLeft, 
  ChevronRight, 
  ArrowLeft, 
  ShieldCheck,
  Star,
  Sparkles
} from 'lucide-react';
import { consultants } from '../data/consultants';
import { useApp } from '../context/AppContext';
import { formatPrice, formatDate, formatTime, getCalendarDays, generateTimeSlots } from '../utils/helpers';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import './Booking.css';

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addBooking } = useApp();
  const consultant = consultants.find(c => c.id === parseInt(id, 10));

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedCallType, setSelectedCallType] = useState('video'); // 'video' or 'audio'
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // Calendar State
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const calendarDays = useMemo(() => {
    return getCalendarDays(currentYear, currentMonth);
  }, [currentYear, currentMonth]);

  const timeSlots = useMemo(() => {
    if (!selectedDate) return [];
    return generateTimeSlots(selectedDate);
  }, [selectedDate]);

  if (!consultant) {
    return (
      <div className="booking-error-page">
        <Navbar />
        <div className="container text-center section">
          <h2>Consultant Not Found</h2>
          <p>We couldn't find the consultant profile you wanted to book.</p>
        </div>
        <Footer />
      </div>
    );
  }

  const handleMonthChange = (direction) => {
    if (direction === 'prev') {
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear(prev => prev - 1);
      } else {
        setCurrentMonth(prev => prev - 1);
      }
    } else {
      if (currentMonth === 11) {
        setCurrentMonth(0);
        setCurrentYear(prev => prev + 1);
      } else {
        setCurrentMonth(prev => prev + 1);
      }
    }
  };

  const handleDateSelect = (dateStr) => {
    setSelectedDate(dateStr);
    setSelectedTime(''); // Reset time when date changes
    setCurrentStep(2); // Auto progress to time selection
  };

  const handleTimeSelect = (timeStr) => {
    setSelectedTime(timeStr);
    setCurrentStep(3); // Auto progress to call type selection
  };

  const handleNext = () => {
    if (currentStep === 1 && !selectedDate) {
      alert('Please select a date.');
      return;
    }
    if (currentStep === 2 && !selectedTime) {
      alert('Please select a time slot.');
      return;
    }
    setCurrentStep(prev => prev + 1);
  };

  const handleBack = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    if (!cardNumber || !expiry || !cvv) {
      alert('Please fill in all payment details.');
      return;
    }

    // Save booking to AppState
    const bookingDetails = {
      consultantId: consultant.id,
      consultantName: consultant.name,
      consultantInitials: consultant.initials,
      consultantColor: consultant.color,
      date: selectedDate,
      time: selectedTime,
      type: selectedCallType,
      status: 'upcoming',
      fee: consultant.sessionFee
    };

    addBooking(bookingDetails);
    setIsSuccess(true);
  };

  const stepList = [
    { num: 1, label: 'Date' },
    { num: 2, label: 'Time' },
    { num: 3, label: 'Call Type' },
    { num: 4, label: 'Checkout' }
  ];

  return (
    <div className="booking-page">
      <Navbar />

      <main className="container section">
        {isSuccess ? (
          <div className="booking-success card text-center glass animate-scale-in">
            <div className="booking-success__badge">
              <Check size={40} />
            </div>
            <h2>Booking Confirmed!</h2>
            <p>Your session with <strong>{consultant.name}</strong> is scheduled successfully.</p>
            
            <div className="booking-success__details card border-slate-100">
              <div className="detail-row">
                <span className="label">Date</span>
                <span className="val">{formatDate(selectedDate)}</span>
              </div>
              <div className="detail-row">
                <span className="label">Time Slot</span>
                <span className="val">{formatTime(selectedTime)}</span>
              </div>
              <div className="detail-row">
                <span className="label">Call Type</span>
                <span className="val capitalize">{selectedCallType} Call</span>
              </div>
              <div className="detail-row">
                <span className="label">Amount Paid</span>
                <span className="val font-bold">{formatPrice(consultant.sessionFee)}</span>
              </div>
            </div>

            <p className="booking-success__help-text">
              We have sent the calendar invite and meeting links (Google Meet/Zoom) to your registered email.
            </p>

            <div className="booking-success__actions">
              <Link to="/student-dashboard" className="btn btn--primary btn--full">
                Go to Dashboard
              </Link>
            </div>
          </div>
        ) : (
          <div className="booking-layout">
            {/* Booking flow panel */}
            <div className="booking-panel card glass">
              <div className="booking-panel__header">
                <Link to={`/consultant/${consultant.id}`} className="flex items-center gap-1 text-muted text-sm mb-4">
                  <ArrowLeft size={14} />
                  <span>Cancel & Return</span>
                </Link>
                <h2>Book Your Mentorship Call</h2>
                <p>Follow these quick steps to schedule your interactive session.</p>
              </div>

              {/* Progress Tracker */}
              <div className="booking-stepper">
                {stepList.map((step) => {
                  const isActive = currentStep === step.num;
                  const isDone = currentStep > step.num;
                  return (
                    <div key={step.num} className={`booking-stepper__step ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}>
                      <div className="booking-stepper__circle">
                        {isDone ? <Check size={12} /> : step.num}
                      </div>
                      <span>{step.label}</span>
                    </div>
                  );
                })}
              </div>

              {/* Step Components */}
              <div className="booking-panel__content">
                {/* Step 1: Calendar Date Selection */}
                {currentStep === 1 && (
                  <div className="booking-step animate-fade-in">
                    <h3 className="booking-step__title">Select Date</h3>
                    <div className="calendar-widget">
                      <div className="calendar-widget__header">
                        <h4>{monthNames[currentMonth]} {currentYear}</h4>
                        <div className="calendar-widget__nav">
                          <button className="btn btn--icon btn--ghost" onClick={() => handleMonthChange('prev')}>
                            <ChevronLeft size={16} />
                          </button>
                          <button className="btn btn--icon btn--ghost" onClick={() => handleMonthChange('next')}>
                            <ChevronRight size={16} />
                          </button>
                        </div>
                      </div>

                      <div className="calendar-widget__days-grid">
                        <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
                        {calendarDays.map((dayObj, i) => {
                          const isSelected = selectedDate === dayObj.date;
                          const isClickable = dayObj.currentMonth && dayObj.available && !dayObj.isPast;
                          return (
                            <button
                              key={i}
                              type="button"
                              className={`calendar-widget__day-btn ${!dayObj.currentMonth ? 'pad' : ''} ${isSelected ? 'selected' : ''} ${isClickable ? 'available' : 'disabled'}`}
                              disabled={!isClickable}
                              onClick={() => dayObj.date && handleDateSelect(dayObj.date)}
                            >
                              {dayObj.day}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Time Slots */}
                {currentStep === 2 && (
                  <div className="booking-step animate-fade-in">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="booking-step__title margin-0">Select Time Slot</h3>
                      <span className="selected-date-badge">{formatDate(selectedDate)}</span>
                    </div>
                    <p className="booking-step__desc">All times are shown in Indian Standard Time (IST).</p>

                    <div className="time-slots-grid">
                      {timeSlots.map((slot, i) => (
                        <button
                          key={i}
                          type="button"
                          className={`time-slot-btn ${selectedTime === slot.time ? 'selected' : ''} ${slot.available ? 'available' : 'disabled'}`}
                          disabled={!slot.available}
                          onClick={() => handleTimeSelect(slot.time)}
                        >
                          <Clock size={14} />
                          <span>{formatTime(slot.time)}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 3: Call Type */}
                {currentStep === 3 && (
                  <div className="booking-step animate-fade-in">
                    <h3 className="booking-step__title">Choose Call Mode</h3>
                    <p className="booking-step__desc">Both options support direct dashboard launches and audio/video sharing.</p>

                    <div className="call-modes-grid grid grid--2">
                      <button
                        type="button"
                        className={`call-mode-card card ${selectedCallType === 'video' ? 'selected' : ''}`}
                        onClick={() => setSelectedCallType('video')}
                      >
                        <Video size={32} />
                        <h4>Video Meeting</h4>
                        <p>Join an interactive face-to-face browser room using Google Meet or Zoom integration.</p>
                      </button>

                      <button
                        type="button"
                        className={`call-mode-card card ${selectedCallType === 'audio' ? 'selected' : ''}`}
                        onClick={() => setSelectedCallType('audio')}
                      >
                        <Phone size={32} />
                        <h4>Audio Meeting</h4>
                        <p>Connect instantly using a secure, high-definition telephone link or dashboard audio bridge.</p>
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 4: Checkout */}
                {currentStep === 4 && (
                  <form className="booking-step animate-fade-in" onSubmit={handlePaymentSubmit}>
                    <h3 className="booking-step__title">Secure Payment</h3>
                    <p className="booking-step__desc">Complete checkout to register booking escrow with CareerVerse support.</p>

                    <div className="checkout-form">
                      <div className="input-group">
                        <label htmlFor="card-num">Credit/Debit Card Number</label>
                        <input
                          id="card-num"
                          type="text"
                          placeholder="4111 2222 3333 4444"
                          maxLength="19"
                          required
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="input"
                        />
                      </div>

                      <div className="grid grid--2">
                        <div className="input-group">
                          <label htmlFor="card-exp">Expiry Date</label>
                          <input
                            id="card-exp"
                            type="text"
                            placeholder="MM/YY"
                            maxLength="5"
                            required
                            value={expiry}
                            onChange={(e) => setExpiry(e.target.value)}
                            className="input"
                          />
                        </div>
                        <div className="input-group">
                          <label htmlFor="card-cvv">Security Code (CVV)</label>
                          <input
                            id="card-cvv"
                            type="password"
                            placeholder="123"
                            maxLength="3"
                            required
                            value={cvv}
                            onChange={(e) => setCvv(e.target.value)}
                            className="input"
                          />
                        </div>
                      </div>

                      <div className="checkout-form__disclaimer">
                        <ShieldCheck size={18} />
                        <span>Secure 256-bit SSL encrypted transaction gateway</span>
                      </div>
                    </div>
                  </form>
                )}
              </div>

              {/* Navigation Actions */}
              <div className="booking-panel__footer">
                {currentStep > 1 ? (
                  <button type="button" className="btn btn--secondary" onClick={handleBack}>
                    <ChevronLeft size={16} />
                    <span>Back</span>
                  </button>
                ) : (
                  <div></div>
                )}

                {currentStep < 4 ? (
                  <button type="button" className="btn btn--primary" onClick={handleNext} disabled={currentStep === 1 && !selectedDate}>
                    <span>Next Step</span>
                    <ChevronRight size={16} />
                  </button>
                ) : (
                  <button type="submit" className="btn btn--primary" onClick={handlePaymentSubmit}>
                    <span>Pay {formatPrice(consultant.sessionFee)}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Sidebar Summary Card */}
            <div className="booking-summary-sidebar">
              <div className="booking-summary-card card glass">
                <h3 className="booking-summary-card__title">Booking Details</h3>
                
                <div className="booking-summary-card__profile">
                  <div className="avatar" style={{ backgroundColor: consultant.color }}>
                    {consultant.initials}
                  </div>
                  <div>
                    <h4>{consultant.name}</h4>
                    <p>{consultant.title}</p>
                    <div className="flex items-center gap-1 text-xs">
                      <Star className="star star--filled" size={12} />
                      <span className="font-semibold">{consultant.rating}</span>
                      <span className="text-muted">({consultant.reviewCount} reviews)</span>
                    </div>
                  </div>
                </div>

                <div className="divider"></div>

                <div className="booking-summary-card__slots">
                  <div className="slot-row">
                    <span className="label">Date</span>
                    <span className="val">{selectedDate ? formatDate(selectedDate) : 'Not selected'}</span>
                  </div>
                  <div className="slot-row">
                    <span className="label">Time</span>
                    <span className="val">{selectedTime ? formatTime(selectedTime) : 'Not selected'}</span>
                  </div>
                  <div className="slot-row">
                    <span className="label">Meeting Type</span>
                    <span className="val capitalize">{selectedCallType} Call</span>
                  </div>
                </div>

                <div className="divider"></div>

                <div className="booking-summary-card__price">
                  <span>Mentorship Fee</span>
                  <span className="price-val">{formatPrice(consultant.sessionFee)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
