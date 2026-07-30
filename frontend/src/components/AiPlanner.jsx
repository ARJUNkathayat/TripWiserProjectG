import React, { useState, useEffect, useCallback, useContext } from 'react';
import {
  Sparkles, MapPin, Calendar, CheckCircle2, Clock, Map,
  DollarSign, Users, Settings, X, Key, Loader2,
  ChevronDown, ChevronUp, Lightbulb, Backpack, PieChart,
  Utensils, Bus, ShoppingBag, Mountain, Hotel, AlertCircle,
  Share2, Printer, Bookmark, BookmarkCheck, CloudSun
} from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { generateItinerary, fetchWeather } from '../services/api';
import { CurrencyContext } from '../context/CurrencyContext';
import './AiPlanner.css';

const ACTIVITY_ICONS = {
  sightseeing: <Map size={16} />,
  food: <Utensils size={16} />,
  transport: <Bus size={16} />,
  hotel: <Hotel size={16} />,
  shopping: <ShoppingBag size={16} />,
  adventure: <Mountain size={16} />,
};

const AiPlanner = () => {
  const { formatPrice } = useContext(CurrencyContext);
  const location = useLocation();
  const [destination, setDestination] = useState(location.state?.destination || '');
  const [days, setDays] = useState(3);

  const parsePlannerPrice = (val) => {
    if (typeof val === 'number') return val;
    if (!val) return 0;
    const digits = val.replace(/[^\d]/g, '');
    return digits ? parseInt(digits, 10) : 0;
  };

  const formatPlannerCost = (costVal) => {
    if (!costVal) return '';
    if (typeof costVal === 'string' && costVal.toLowerCase().includes('free')) {
      return costVal;
    }
    const numeric = parsePlannerPrice(costVal);
    if (numeric === 0) return costVal;
    return formatPrice(numeric);
  };
  const [budget, setBudget] = useState('15000');
  const [travelers, setTravelers] = useState(2);
  const [style, setStyle] = useState('mid-range');
  const [interests, setInterests] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [itinerary, setItinerary] = useState(null);
  const [error, setError] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('gemini_api_key') || '');
  const [expandedDay, setExpandedDay] = useState(null);
  const [isSaved, setIsSaved] = useState(false);
  const [shareTooltip, setShareTooltip] = useState(false);
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);

  const loadingSteps = [
    "Analyzing your travel preferences...",
    "Researching top attractions & restaurants...",
    "Optimizing routes and timings...",
    "Calculating budget breakdown...",
    "Crafting your perfect itinerary..."
  ];

  // Fetch weather when destination changes (debounced)
  useEffect(() => {
    if (!destination || destination.length < 2) {
      setWeather(null);
      return;
    }

    const timer = setTimeout(async () => {
      setWeatherLoading(true);
      const data = await fetchWeather(destination);
      setWeather(data);
      setWeatherLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [destination]);

  const saveApiKey = () => {
    localStorage.setItem('gemini_api_key', apiKey);
    setShowSettings(false);
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setError(null);

    const key = apiKey || localStorage.getItem('gemini_api_key');
    if (!key) {
      setShowSettings(true);
      setError('Please set your Gemini API key first.');
      return;
    }

    setLoading(true);
    setLoadingStep(0);
    setIsSaved(false);

    // Animate loading steps
    const interval = setInterval(() => {
      setLoadingStep(prev => {
        if (prev >= loadingSteps.length - 1) return prev;
        return prev + 1;
      });
    }, 2000);

    try {
      const result = await generateItinerary(key, {
        destination, days, budget, travelers, style, interests
      });
      setItinerary(result);
      setExpandedDay(0);
    } catch (err) {
      setError(err.message || 'Failed to generate itinerary. Check your API key.');
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  const resetPlanner = () => {
    setItinerary(null);
    setError(null);
    setExpandedDay(null);
    setIsSaved(false);
  };

  // Save itinerary to localStorage
  const saveItinerary = useCallback(() => {
    if (!itinerary) return;
    const saved = JSON.parse(localStorage.getItem('saved_itineraries') || '[]');
    const entry = {
      id: Date.now(),
      destination,
      days,
      budget,
      travelers,
      style,
      createdAt: new Date().toISOString(),
      itinerary,
    };
    saved.unshift(entry);
    // Keep max 20
    if (saved.length > 20) saved.pop();
    localStorage.setItem('saved_itineraries', JSON.stringify(saved));
    setIsSaved(true);
  }, [itinerary, destination, days, budget, travelers, style]);

  // Share itinerary as text
  const shareItinerary = useCallback(() => {
    if (!itinerary) return;
    let text = `🗺️ ${itinerary.title}\n${itinerary.summary}\n\n`;
    text += `💰 ${itinerary.totalEstimatedCost} | 📅 ${days} Days | 👥 ${travelers} Travelers\n\n`;

    (itinerary.days || []).forEach(day => {
      text += `━━━ Day ${day.day}: ${day.title} ━━━\n`;
      (day.activities || []).forEach(act => {
        text += `  ${act.time} — ${act.activity}\n`;
        if (act.location) text += `  📍 ${act.location}\n`;
      });
      text += '\n';
    });

    if (itinerary.tips?.length) {
      text += `💡 Tips:\n`;
      itinerary.tips.forEach(tip => { text += `  • ${tip}\n`; });
    }

    text += `\n— Generated by TripWiser AI Planner`;

    navigator.clipboard.writeText(text).then(() => {
      setShareTooltip(true);
      setTimeout(() => setShareTooltip(false), 2000);
    });
  }, [itinerary, days, travelers]);

  // Print itinerary
  const printItinerary = useCallback(() => {
    // Expand all days before printing
    window.print();
  }, []);

  return (
    <section className="ai-planner-section">
      <div className="planner-container">
        {/* Header */}
        <div className="planner-header text-center animate-fade-in">
          <div className="planner-header-row">
            <div>
              <Sparkles size={36} className="header-icon" style={{ color: 'var(--accent-primary)', marginBottom: 8 }} />
              <h2 className="premium-title">AI Itinerary <span className="text-gradient">Generator</span></h2>
              <p className="premium-subtitle">Powered by Google Gemini — your personal AI travel planner.</p>
            </div>
            <button className="btn-settings" onClick={() => setShowSettings(true)} title="API Settings">
              <Settings size={20} />
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="planner-error glass-panel animate-fade-in">
            <AlertCircle size={18} />
            <span>{error}</span>
            <button onClick={() => setError(null)}><X size={16} /></button>
          </div>
        )}

        {/* Weather Widget */}
        {!loading && !itinerary && weather && (
          <div className="glass-panel animate-fade-in" style={{
            padding: '16px 24px',
            marginBottom: 20,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            justifyContent: 'space-between',
            flexWrap: 'wrap'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: '2rem' }}>{weather.icon}</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>
                  {weather.city}, {weather.country}
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                  {weather.condition}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>{weather.temperature}°C</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Temp</div>
              </div>
              <div style={{ width: 1, height: 30, background: 'var(--border-default)' }}></div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>{weather.humidity}%</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Humidity</div>
              </div>
              <div style={{ width: 1, height: 30, background: 'var(--border-default)' }}></div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>{weather.windSpeed} km/h</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Wind</div>
              </div>
            </div>
          </div>
        )}

        {!loading && !itinerary && weatherLoading && destination.length >= 2 && (
          <div className="glass-panel animate-fade-in" style={{ padding: '14px 24px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            <CloudSun size={18} /> Loading weather for {destination}...
          </div>
        )}

        {/* Input Form */}
        {!loading && !itinerary && (
          <form className="planner-form glass-panel animate-fade-in" onSubmit={handleGenerate}>
            <div className="form-group">
              <label>Dream Destination</label>
              <div className="input-with-icon">
                <MapPin size={18} className="input-icon" />
                <input
                  type="text"
                  placeholder="e.g. Delhi, Goa, Kerala, Rajasthan"
                  required
                  className="form-input"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Trip Duration (Days)</label>
                <div className="input-with-icon">
                  <Calendar size={18} className="input-icon" />
                  <input type="number" min="1" max="14" value={days}
                    onChange={(e) => setDays(parseInt(e.target.value))}
                    required className="form-input" />
                </div>
              </div>
              <div className="form-group">
                <label>Budget Per Person (₹)</label>
                <div className="input-with-icon">
                  <DollarSign size={18} className="input-icon" />
                  <input type="text" value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    required className="form-input" placeholder="15000" />
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Number of Travelers</label>
                <div className="input-with-icon">
                  <Users size={18} className="input-icon" />
                  <input type="number" min="1" max="20" value={travelers}
                    onChange={(e) => setTravelers(parseInt(e.target.value))}
                    required className="form-input" />
                </div>
              </div>
              <div className="form-group">
                <label>Travel Style</label>
                <select className="form-input" value={style}
                  onChange={(e) => setStyle(e.target.value)} required>
                  <option value="budget">Budget Backpacker</option>
                  <option value="mid-range">Mid-Range Comfort</option>
                  <option value="luxury">Luxury & Premium</option>
                  <option value="adventure">Adventure & Thrills</option>
                  <option value="cultural">Culture & Heritage</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Interests (optional)</label>
              <div className="input-with-icon">
                <Sparkles size={18} className="input-icon" />
                <input
                  type="text"
                  placeholder="e.g. street food, photography, temples, nightlife"
                  className="form-input"
                  value={interests}
                  onChange={(e) => setInterests(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="btn-ai-generate w-full mt-4 justify-center">
              <Sparkles size={18} /> Generate AI Itinerary
            </button>
          </form>
        )}

        {/* Loading Animation */}
        {loading && (
          <div className="loading-container glass-panel animate-fade-in">
            <div className="ai-orb"></div>
            <h3 className="loading-text">{loadingSteps[loadingStep]}</h3>
            <div className="progress-bar-bg">
              <div
                className="progress-bar-fill"
                style={{ width: `${((loadingStep + 1) / loadingSteps.length) * 100}%` }}
              ></div>
            </div>
            <p className="loading-hint">This may take 10-15 seconds...</p>
          </div>
        )}

        {/* Generated Itinerary */}
        {itinerary && (
          <div className="itinerary-result animate-fade-in">
            {/* Hero Banner */}
            <div className="itinerary-hero glass-panel">
              <div className="itinerary-hero-bg"></div>
              <div className="itinerary-hero-content">
                <CheckCircle2 size={28} className="success-icon" />
                <h2>{itinerary.title}</h2>
                <p className="itinerary-summary">{itinerary.summary}</p>
                <div className="itinerary-meta">
                  <span><Calendar size={14} /> {days} Days</span>
                  <span><Users size={14} /> {travelers} Travelers</span>
                  <span>{formatPlannerCost(itinerary.totalEstimatedCost)}</span>
                  {itinerary.bestTimeToVisit && (
                    <span><Clock size={14} /> Best: {itinerary.bestTimeToVisit}</span>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="itinerary-actions">
              <button className={`btn-action ${isSaved ? 'saved' : ''}`} onClick={saveItinerary}>
                {isSaved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                {isSaved ? 'Saved!' : 'Save Trip'}
              </button>
              <button className="btn-action" onClick={shareItinerary} style={{ position: 'relative' }}>
                <Share2 size={16} />
                {shareTooltip ? 'Copied!' : 'Share'}
              </button>
              <button className="btn-action" onClick={printItinerary}>
                <Printer size={16} /> Print
              </button>
            </div>

            {/* Budget Breakdown */}
            {itinerary.budgetBreakdown && (
              <div className="budget-breakdown glass-panel">
                <h3><PieChart size={20} /> Budget Breakdown</h3>
                <div className="budget-grid">
                  {Object.entries(itinerary.budgetBreakdown).map(([key, value]) => (
                    <div key={key} className="budget-item">
                      <span className="budget-label">{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                      <span className="budget-value">{formatPlannerCost(value)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Day-by-Day Itinerary */}
            <div className="days-container">
              {(itinerary.days || []).map((day, dayIndex) => (
                <div key={dayIndex}
                  className={`day-card glass-panel ${expandedDay === dayIndex ? 'expanded' : ''}`}>
                  <div className="day-header" onClick={() => setExpandedDay(expandedDay === dayIndex ? null : dayIndex)}>
                    <div className="day-header-left">
                      <span className="day-badge">Day {day.day}</span>
                      <h4>{day.title}</h4>
                    </div>
                    {expandedDay === dayIndex ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>

                  {expandedDay === dayIndex && (
                    <div className="day-content animate-fade-in">
                      <ul className="timeline">
                        {(day.activities || []).map((act, actIndex) => (
                          <li key={actIndex} className="timeline-item">
                            <div className="timeline-dot">
                              {ACTIVITY_ICONS[act.type] || <Clock size={16} />}
                            </div>
                            <div className="timeline-content">
                              <div className="timeline-time">{act.time}</div>
                              <h5 className="timeline-activity">{act.activity}</h5>
                              <p className="timeline-desc">{act.description}</p>
                              <div className="timeline-meta">
                                {act.estimatedCost && (
                                  <span className="cost-tag">{formatPlannerCost(act.estimatedCost)}</span>
                                )}
                                {act.location && (
                                  <span className="location-tag"><MapPin size={12} /> {act.location}</span>
                                )}
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Tips & Packing */}
            <div className="extras-grid">
              {itinerary.tips && itinerary.tips.length > 0 && (
                <div className="extras-card glass-panel">
                  <h3><Lightbulb size={20} /> Travel Tips</h3>
                  <ul className="extras-list">
                    {itinerary.tips.map((tip, i) => (
                      <li key={i}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
              {itinerary.packingList && itinerary.packingList.length > 0 && (
                <div className="extras-card glass-panel">
                  <h3><Backpack size={20} /> Packing List</h3>
                  <div className="packing-tags">
                    {itinerary.packingList.map((item, i) => (
                      <span key={i} className="packing-tag">{item}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button className="btn-secondary w-full mt-4" onClick={resetPlanner}>
              Generate Another Itinerary
            </button>
          </div>
        )}
      </div>

      {/* API Key Settings Modal */}
      {showSettings && (
        <div className="settings-overlay" onClick={() => setShowSettings(false)}>
          <div className="settings-modal glass-panel" onClick={e => e.stopPropagation()}>
            <div className="settings-header">
              <h3><Key size={20} /> API Configuration</h3>
              <button onClick={() => setShowSettings(false)}><X size={20} /></button>
            </div>
            <div className="settings-body">
              <p className="settings-info">
                Enter your Google Gemini API key to enable AI-powered itinerary generation.
                Get your free key from <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">Google AI Studio</a>.
              </p>
              <div className="form-group">
                <label>Gemini API Key</label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="AIzaSy..."
                  className="form-input"
                />
              </div>
              <button className="btn-ai-generate w-full" onClick={saveApiKey}>
                <CheckCircle2 size={16} /> Save API Key
              </button>
              <p className="settings-note">
                🔒 Your key is stored locally in your browser and never sent to our servers.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AiPlanner;
