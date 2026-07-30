import { useState, useContext } from 'react';
import { Calendar, Users, Plane, CreditCard, CheckCircle, AlertCircle, Building2 } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { createBooking, triggerGamificationAction } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { CurrencyContext } from '../context/CurrencyContext';
import './BookingForm.css';

const BookingForm = () => {
  const { user } = useContext(AuthContext);
  const { selectedCurrency, convertPrice, formatPrice, getExchangeRate } = useContext(CurrencyContext);
  const location = useLocation();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  
  // Form State
  const [formData, setFormData] = useState({
    bookingType: 'flight', // 'flight' or 'hotel'
    origin: '',
    destination: location.state?.destination || '',
    date: '',
    travelers: 2,
    duration: 1, // hotel stay duration in nights
    travelMode: 'first_flight' // flight class or hotel tier
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTypeChange = (type) => {
    setFormData(prev => ({
      ...prev,
      bookingType: type,
      travelMode: type === 'flight' ? 'first_flight' : 'five_star',
      origin: '',
      duration: 1
    }));
  };

  const calculateTotalCost = () => {
    let finalAmount = 0;
    if (formData.bookingType === 'hotel') {
      const rate = formData.travelMode === 'five_star' ? 35000.0 :
                   formData.travelMode === 'villa' ? 75000.0 :
                   20000.0; // boutique_resort fallback
      finalAmount = parseInt(formData.travelers, 10) * parseInt(formData.duration || 1, 10) * rate;
    } else {
      finalAmount = formData.travelMode === 'private_jet' ? formData.travelers * 500000.0 : 
                   formData.travelMode === 'first_flight' ? formData.travelers * 150000.0 : 
                   formData.travelMode === 'business_flight' ? formData.travelers * 45000.0 : 
                   formData.travelers * 12000.0;
    }
    return finalAmount;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    try {
      const finalAmount = calculateTotalCost();
      const currentRate = getExchangeRate(selectedCurrency);

      // Map frontend data to the expected Java Booking entity
      const bookingPayload = {
        userId: user ? user.id : null,
        bookingType: formData.bookingType,
        duration: formData.bookingType === 'hotel' ? parseInt(formData.duration, 10) : null,
        origin: formData.bookingType === 'flight' ? formData.origin : null,
        destination: formData.destination,
        transportType: formData.travelMode,
        travelDate: formData.date,
        travelers: parseInt(formData.travelers, 10),
        amount: finalAmount,
        originalPrice: finalAmount,
        convertedPrice: finalAmount * currentRate,
        currencyUsed: selectedCurrency,
        exchangeRate: currentRate,
        status: "CONFIRMED"
      };

      // Call the Java Backend
      await createBooking(bookingPayload);
      
      // Trigger Gamification XP Award
      try {
        const actionType = formData.bookingType === 'hotel' ? 'BOOKING_HOTEL' : 'COMPLETED_TRIP';
        await triggerGamificationAction(actionType);
      } catch (gErr) {
        console.error("Gamification action trigger error:", gErr);
      }
      
      setStep(3); // Success step
    } catch (err) {
      setError("Failed to connect to the booking service. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="booking-section">
      <div className="booking-container glass-panel animate-fade-in">
        <div className="booking-header">
          <h2 className="booking-title">
            {formData.bookingType === 'flight' ? 'Book Your Flight' : 'Book Your Hotel'}
          </h2>
          <p className="booking-subtitle">
            {formData.bookingType === 'flight' ? 'Premium Air Travel Services' : 'Luxury Stays & Accommodations'}
          </p>

          {/* Switcher */}
          {step === 1 && (
            <div className="booking-type-switcher">
              <button 
                type="button"
                className={`switcher-btn ${formData.bookingType === 'flight' ? 'active' : ''}`}
                onClick={() => handleTypeChange('flight')}
              >
                <Plane size={16} /> Flight Booking
              </button>
              <button 
                type="button"
                className={`switcher-btn ${formData.bookingType === 'hotel' ? 'active' : ''}`}
                onClick={() => handleTypeChange('hotel')}
              >
                <Building2 size={16} /> Hotel Booking
              </button>
            </div>
          )}
          
          <div className="booking-steps">
            <div className={`step ${step >= 1 ? 'active' : ''}`}>
              <div className="step-icon">
                {formData.bookingType === 'flight' ? <Plane size={16} /> : <Building2 size={16} />}
              </div>
              <span>Details</span>
            </div>
            <div className={`step-line ${step >= 2 ? 'active' : ''}`}></div>
            <div className={`step ${step >= 2 ? 'active' : ''}`}>
              <div className="step-icon"><CreditCard size={16} /></div>
              <span>Payment</span>
            </div>
          </div>
        </div>

        {error && (
          <div className="error-message" style={{ background: 'rgba(239, 68, 68, 0.2)', padding: '10px', borderRadius: '8px', color: '#fca5a5', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
            <AlertCircle size={18} /> {error}
          </div>
        )}

        {step === 1 && (
          <form className="booking-form" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
            {formData.bookingType === 'flight' ? (
              <div className="form-row animate-fade-in">
                <div className="form-group">
                  <label>From (Origin)</label>
                  <select 
                    name="origin" 
                    value={formData.origin} 
                    onChange={handleInputChange}
                    required 
                    className="form-input"
                  >
                    <option value="">Select Origin</option>
                    <option value="delhi">Delhi (DEL)</option>
                    <option value="mumbai">Mumbai (BOM)</option>
                    <option value="bangalore">Bangalore (BLR)</option>
                    <option value="kolkata">Kolkata (CCU)</option>
                    <option value="jaipur">Jaipur (JAI)</option>
                    <option value="goa">Goa (GOI)</option>
                    <option value="london">London (LHR)</option>
                    <option value="new_york">New York (JFK)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>To (Destination)</label>
                  <select 
                    name="destination" 
                    value={formData.destination} 
                    onChange={handleInputChange}
                    required 
                    className="form-input"
                  >
                    <option value="">Select Destination</option>
                    <option value="goa">Goa, India (GOI)</option>
                    <option value="kerala">Kerala, India (COK)</option>
                    <option value="manali">Manali, India (KUU)</option>
                    <option value="shimla">Shimla, India (SLV)</option>
                    <option value="delhi">Delhi, India (DEL)</option>
                    <option value="mumbai">Mumbai, India (BOM)</option>
                    <option value="maldives">Maldives (MLE)</option>
                    <option value="paris">Paris, France (CDG)</option>
                    <option value="swiss_alps">Swiss Alps (ZRH)</option>
                  </select>
                </div>
              </div>
            ) : (
              <div className="form-row animate-fade-in">
                <div className="form-group">
                  <label>Hotel Location / Destination</label>
                  <select 
                    name="destination" 
                    value={formData.destination} 
                    onChange={handleInputChange}
                    required 
                    className="form-input"
                  >
                    <option value="">Select Destination</option>
                    <option value="goa">Goa, India</option>
                    <option value="kerala">Kerala, India</option>
                    <option value="manali">Manali, India</option>
                    <option value="shimla">Shimla, India</option>
                    <option value="delhi">Delhi, India</option>
                    <option value="mumbai">Mumbai, India</option>
                    <option value="maldives">Maldives</option>
                    <option value="paris">Paris, France</option>
                    <option value="swiss_alps">Swiss Alps</option>
                  </select>
                </div>
              </div>
            )}
            
            <div className="form-row">
              <div className="form-group">
                <label>{formData.bookingType === 'flight' ? 'Flight Class / Service' : 'Hotel Class / Service'}</label>
                <select 
                  name="travelMode" 
                  value={formData.travelMode} 
                  onChange={handleInputChange}
                  required 
                  className="form-input"
                >
                  {formData.bookingType === 'flight' ? (
                    <>
                      <option value="economy_flight">Economy Class Flight</option>
                      <option value="business_flight">Business Class Flight</option>
                      <option value="first_flight">First Class Flight</option>
                      <option value="private_jet">Private Jet Charter</option>
                    </>
                  ) : (
                    <>
                      <option value="five_star">5-Star Luxury Hotel</option>
                      <option value="boutique_resort">Boutique Resort</option>
                      <option value="villa">Exclusive Private Villa</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>{formData.bookingType === 'flight' ? 'Departure Date' : 'Check-in Date'}</label>
                <div className="input-with-icon">
                  <Calendar size={18} className="input-icon" />
                  <input 
                    type="date" 
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required 
                    className="form-input" 
                  />
                </div>
              </div>
              <div className="form-group">
                <label>{formData.bookingType === 'flight' ? 'Travelers' : 'Guests'}</label>
                <div className="input-with-icon">
                  <Users size={18} className="input-icon" />
                  <input 
                    type="number" 
                    name="travelers"
                    min="1" max="10" 
                    value={formData.travelers}
                    onChange={handleInputChange}
                    required 
                    className="form-input" 
                  />
                </div>
              </div>
              {formData.bookingType === 'hotel' && (
                <div className="form-group animate-fade-in">
                  <label>Duration of Stay (Nights)</label>
                  <input 
                    type="number" 
                    name="duration"
                    min="1" max="30" 
                    value={formData.duration}
                    onChange={handleInputChange}
                    required 
                    className="form-input" 
                  />
                </div>
              )}
            </div>

            <button type="submit" className="btn-primary w-full mt-4">
              Continue to Payment
            </button>
          </form>
        )}

        {step === 2 && (
          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="checkout-summary glass-panel" style={{ padding: '16px', marginBottom: '20px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <h4 style={{ color: 'var(--accent-primary)', marginBottom: '10px' }}>Booking Summary</h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.9rem' }}>
                <span>Original Price (INR):</span>
                <span>₹{calculateTotalCost().toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.9rem' }}>
                <span>Exchange Rate:</span>
                <span>1 INR = {getExchangeRate(selectedCurrency)} {selectedCurrency}</span>
              </div>
              <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.1)', margin: '10px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.05rem', color: 'white' }}>
                <span>Total Amount:</span>
                <span>{formatPrice(calculateTotalCost())}</span>
              </div>
            </div>

            <div className="form-group">
              <label>Card Number</label>
              <input type="text" placeholder="XXXX XXXX XXXX XXXX" required className="form-input" />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Expiry Date</label>
                <input type="text" placeholder="MM/YY" required className="form-input" />
              </div>
              <div className="form-group">
                <label>CVC</label>
                <input type="text" placeholder="123" required className="form-input" />
              </div>
            </div>

            <div className="form-actions">
              <button type="button" className="btn-secondary" onClick={() => setStep(1)}>
                Back
              </button>
              <button type="submit" className="btn-primary" disabled={isSubmitting}>
                {isSubmitting ? 'Processing via Backend...' : 'Confirm Booking'}
              </button>
            </div>
          </form>
        )}

        {step === 3 && (
          <div className="booking-success">
            <CheckCircle size={64} className="success-icon" />
            <h3>Booking Confirmed!</h3>
            <p>
              Your {formData.bookingType === 'flight' ? 'flight' : 'hotel'} booking for <strong>{formData.destination}</strong> is booked successfully in the Java database.
            </p>
            <button className="btn-primary mt-4" onClick={() => {
              setStep(1);
              setFormData({ 
                bookingType: 'flight',
                origin: '', 
                destination: '', 
                date: '', 
                travelers: 2, 
                duration: 1, 
                travelMode: 'first_flight' 
              });
            }}>
              Book Another Trip
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default BookingForm;
