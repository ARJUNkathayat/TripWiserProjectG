const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8085';

export const fetchRecommendations = async (type = '', budget = '') => {
  try {
    let url = `${API_BASE_URL}/recommend`;
    const params = new URLSearchParams();
    if (type) params.append('type', type);
    if (budget) params.append('budget', budget);
    
    if (params.toString()) {
      url += `?${params.toString()}`;
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching recommendations. Backend might be offline. Using mock data.");
    return ["Goa", "Manali", "Shimla", "Delhi", "Mumbai", "Kerala"];
  }
};

export const createBooking = async (bookingData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/booking`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(bookingData)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error creating booking. Backend might be offline. Using mock success.");
    // Simulate a successful booking response
    return {
      id: Math.floor(Math.random() * 1000),
      ...bookingData,
      status: "CONFIRMED_MOCK"
    };
  }
};

export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error registering. Backend might be offline.");
    throw error;
  }
};

export const loginUser = async (credentials) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error logging in. Backend might be offline.");
    throw error;
  }
};

export const getUserBookings = async (userId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/booking/user/${userId}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching bookings. Backend might be offline.");
    return [];
  }
};

export const updateBookingStatus = async (bookingId, status) => {
  try {
    const response = await fetch(`${API_BASE_URL}/booking/status/${bookingId}?status=${status}`, {
      method: 'PUT'
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error updating booking status. Backend might be offline.");
    throw error;
  }
};

// ===== ADMIN: Destination CRUD =====

export const fetchAllDestinations = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/destinations`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching destinations.", error);
    return [];
  }
};

export const createDestination = async (data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/destinations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error creating destination.", error);
    throw error;
  }
};

export const updateDestination = async (id, data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/destinations/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error updating destination.", error);
    throw error;
  }
};

export const deleteDestination = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/destinations/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return true;
  } catch (error) {
    console.error("Error deleting destination.", error);
    throw error;
  }
};

// ===== ADMIN: Restaurant CRUD =====

export const fetchRestaurants = async (city = '', cuisine = '', veg = null) => {
  try {
    let url = `${API_BASE_URL}/restaurants`;
    const params = new URLSearchParams();
    if (city) params.append('city', city);
    if (cuisine) params.append('cuisine', cuisine);
    if (veg !== null) params.append('veg', veg);
    if (params.toString()) url += `?${params.toString()}`;
    
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching restaurants.", error);
    return [];
  }
};

export const createRestaurant = async (data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/restaurants`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error creating restaurant.", error);
    throw error;
  }
};

export const updateRestaurant = async (id, data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/restaurants/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error updating restaurant.", error);
    throw error;
  }
};

export const deleteRestaurant = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/restaurants/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return true;
  } catch (error) {
    console.error("Error deleting restaurant.", error);
    throw error;
  }
};

// ===== AI ITINERARY GENERATOR (Gemini API) =====

const GEMINI_MODELS = [
  'gemini-2.0-flash',
  'gemini-1.5-flash',
];

/**
 * Aggressively cleans AI response text to extract valid JSON.
 * Handles markdown fences, extra whitespace, partial responses, etc.
 */
function cleanJsonResponse(text) {
  let cleaned = text.trim();
  
  // Remove markdown code fences (case-insensitive, with optional language tag)
  cleaned = cleaned.replace(/^```(?:json|JSON|js|javascript)?\s*\n?/i, '');
  cleaned = cleaned.replace(/\n?\s*```\s*$/i, '');
  cleaned = cleaned.trim();

  // If the text doesn't start with {, try to find the first {
  const firstBrace = cleaned.indexOf('{');
  if (firstBrace > 0) {
    cleaned = cleaned.substring(firstBrace);
  }

  // If the text doesn't end with }, try to find the last }
  const lastBrace = cleaned.lastIndexOf('}');
  if (lastBrace !== -1 && lastBrace < cleaned.length - 1) {
    cleaned = cleaned.substring(0, lastBrace + 1);
  }

  return cleaned;
}

/**
 * Parses a Gemini API error response and returns a user-friendly message.
 */
function parseGeminiError(status, errorData) {
  const message = errorData?.error?.message || '';
  
  switch (status) {
    case 400:
      if (message.includes('API_KEY')) {
        return 'Invalid API key. Please check your Gemini API key in settings.';
      }
      return `Bad request: ${message || 'Please check your input and try again.'}`;
    case 401:
    case 403:
      return 'API key unauthorized or disabled. Please generate a new key from Google AI Studio.';
    case 429:
      return 'Rate limit exceeded. Please wait a minute and try again (free tier allows 15 requests/minute).';
    case 500:
    case 503:
      return 'Gemini API is temporarily unavailable. Please try again in a few seconds.';
    default:
      return message || `API error (${status}). Please try again.`;
  }
}

/**
 * Calls the Gemini API with retry logic and structured JSON output.
 */
async function callGeminiAPI(apiKey, prompt, modelIndex = 0) {
  const model = GEMINI_MODELS[modelIndex] || GEMINI_MODELS[0];
  
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 8192,
          responseMimeType: 'application/json',
        }
      })
    }
  );

  if (!response.ok) {
    let errorData = {};
    try { errorData = await response.json(); } catch (e) { /* ignore */ }
    throw new Error(parseGeminiError(response.status, errorData));
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    const finishReason = data.candidates?.[0]?.finishReason;
    if (finishReason === 'SAFETY') {
      throw new Error('Response was blocked by safety filters. Try a different destination or adjust your inputs.');
    }
    throw new Error('No response received from AI. Please try again.');
  }

  return text;
}

export const generateItinerary = async (apiKey, tripData) => {
  const { destination, days, budget, travelers, style, interests } = tripData;

  const prompt = `You are an expert travel planner. Create a detailed ${days}-day travel itinerary for ${destination}.

Travel Details:
- Budget: ₹${budget} per person
- Number of travelers: ${travelers}
- Travel style: ${style}
- Interests: ${interests || 'general sightseeing'}

Respond with a JSON object in this exact schema:
{
  "title": "A catchy trip title",
  "summary": "A 2-3 sentence overview of the trip",
  "totalEstimatedCost": "₹XX,XXX per person",
  "bestTimeToVisit": "Month - Month",
  "days": [
    {
      "day": 1,
      "title": "Day title/theme",
      "activities": [
        {
          "time": "09:00 AM",
          "activity": "Activity name",
          "description": "Brief description",
          "estimatedCost": "₹XXX",
          "type": "sightseeing|food|transport|hotel|shopping|adventure",
          "location": "Specific location name"
        }
      ]
    }
  ],
  "tips": ["Tip 1", "Tip 2", "Tip 3"],
  "packingList": ["Item 1", "Item 2"],
  "budgetBreakdown": {
    "accommodation": "₹XX,XXX",
    "food": "₹XX,XXX",
    "transport": "₹XX,XXX",
    "activities": "₹XX,XXX",
    "shopping": "₹XX,XXX"
  }
}

Include realistic Indian restaurants with actual dish recommendations, real tourist spots, and practical transport suggestions. Make costs realistic for the ${style} travel style.`;

  const MAX_RETRIES = 2;
  let lastError = null;

  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      const text = await callGeminiAPI(apiKey, prompt, attempt > 0 ? 1 : 0);
      const cleanText = cleanJsonResponse(text);
      const parsed = JSON.parse(cleanText);

      // Basic validation
      if (!parsed.title || !parsed.days || !Array.isArray(parsed.days)) {
        throw new Error('Invalid itinerary structure received.');
      }

      return parsed;
    } catch (err) {
      lastError = err;
      console.warn(`Attempt ${attempt + 1} failed:`, err.message);

      // Don't retry for auth/key errors
      if (err.message.includes('API key') || err.message.includes('unauthorized') || err.message.includes('Rate limit')) {
        throw err;
      }

      // Wait before retry
      if (attempt < MAX_RETRIES - 1) {
        await new Promise(resolve => setTimeout(resolve, 1500));
      }
    }
  }

  throw lastError || new Error('Failed to generate itinerary after multiple attempts. Please try again.');
};

// ===== WEATHER API (Open-Meteo — Free, No Key Required) =====

export const fetchWeather = async (city) => {
  try {
    // First, geocode the city name
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
    );
    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      return null;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // Fetch weather
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`
    );
    const weatherData = await weatherResponse.json();
    const current = weatherData.current;

    return {
      city: name,
      country,
      temperature: Math.round(current.temperature_2m),
      humidity: current.relative_humidity_2m,
      windSpeed: Math.round(current.wind_speed_10m),
      weatherCode: current.weather_code,
      condition: getWeatherCondition(current.weather_code),
      icon: getWeatherIcon(current.weather_code),
    };
  } catch (error) {
    console.error("Error fetching weather:", error);
    return null;
  }
};

function getWeatherCondition(code) {
  const conditions = {
    0: 'Clear Sky', 1: 'Mainly Clear', 2: 'Partly Cloudy', 3: 'Overcast',
    45: 'Foggy', 48: 'Rime Fog',
    51: 'Light Drizzle', 53: 'Drizzle', 55: 'Heavy Drizzle',
    61: 'Light Rain', 63: 'Rain', 65: 'Heavy Rain',
    71: 'Light Snow', 73: 'Snow', 75: 'Heavy Snow',
    80: 'Light Showers', 81: 'Showers', 82: 'Heavy Showers',
    95: 'Thunderstorm', 96: 'Thunderstorm w/ Hail', 99: 'Severe Thunderstorm',
  };
  return conditions[code] || 'Unknown';
}

function getWeatherIcon(code) {
  if (code === 0) return '☀️';
  if (code <= 2) return '🌤️';
  if (code === 3) return '☁️';
  if (code <= 48) return '🌫️';
  if (code <= 55) return '🌦️';
  if (code <= 65) return '🌧️';
  if (code <= 75) return '❄️';
  if (code <= 82) return '🌧️';
  return '⛈️';
}

// ===== CURRENCY API (Free) =====

export const fetchExchangeRates = async (base = 'INR') => {
  try {
    const response = await fetch(`https://open.er-api.com/v6/latest/${base}`);
    const data = await response.json();
    if (data.result === 'success') {
      return data.rates;
    }
    return null;
  } catch (error) {
    console.error("Error fetching exchange rates:", error);
    return null;
  }
};

// ===== AUTH HEADER HELPER =====

/**
 * Get authorization header with JWT token from localStorage.
 */
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Authorization': token ? `Bearer ${token}` : '',
  };
};

// ===== BUSINESS PARTNER REGISTRATION =====

/**
 * Register a business profile with file uploads.
 * Uses FormData for multipart/form-data submission.
 */
export const registerBusinessProfile = async (formData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/business/register`, {
      method: 'POST',
      headers: {
        ...getAuthHeaders(),
        // Don't set Content-Type — browser will set it with boundary for FormData
      },
      body: formData // FormData object
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || `HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error registering business profile:", error);
    throw error;
  }
};

// ===== BUSINESS PROFILE APIs =====

export const getMyBusinessProfile = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/business/profile/me`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching business profile:", error);
    return null;
  }
};

export const getMyBusinessStatus = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/business/status/me`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching business status:", error);
    return null;
  }
};

// ===== ADMIN: BUSINESS VERIFICATION APIs =====

export const fetchPendingBusinesses = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/business/pending`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching pending businesses:", error);
    return [];
  }
};

export const fetchAllBusinesses = async (status = '') => {
  try {
    let url = `${API_BASE_URL}/admin/business/all`;
    if (status) url += `?status=${status}`;
    const response = await fetch(url, {
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching businesses:", error);
    return [];
  }
};

export const fetchBusinessById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/business/${id}`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching business:", error);
    throw error;
  }
};

export const approveBusinessProfile = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/business/${id}/approve`, {
      method: 'PUT',
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error approving business:", error);
    throw error;
  }
};

export const rejectBusinessProfile = async (id, reason) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/business/${id}/reject`, {
      method: 'PUT',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ reason })
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error rejecting business:", error);
    throw error;
  }
};

/**
 * Build the full URL for an uploaded file.
 */
export const getFileUrl = (relativePath) => {
  if (!relativePath) return null;
  if (relativePath.startsWith('http')) return relativePath;
  return `${API_BASE_URL}/files/${relativePath}`;
};

// ==========================================
// GAMIFICATION APIs
// ==========================================

export const fetchGamificationProfile = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/gamification/profile`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching gamification profile:", error);
    return null;
  }
};

export const claimDailyCheckin = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/gamification/daily-checkin`, {
      method: 'POST',
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error claiming daily checkin:", error);
    throw error;
  }
};

export const fetchLeaderboard = async (type = 'XP') => {
  try {
    const response = await fetch(`${API_BASE_URL}/gamification/leaderboard?type=${type}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching leaderboard:", error);
    return [];
  }
};

export const fetchRewardCoupons = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/gamification/rewards`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching reward coupons:", error);
    return [];
  }
};

export const redeemRewardCoupon = async (couponId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/gamification/rewards/redeem/${couponId}`, {
      method: 'POST',
      headers: getAuthHeaders()
    });
    if (!response.ok) {
      const errText = await response.text();
      throw new Error(errText || `HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error redeeming coupon:", error);
    throw error;
  }
};

export const fetchMyCoupons = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/gamification/my-coupons`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching my coupons:", error);
    return [];
  }
};

export const triggerGamificationAction = async (actionType) => {
  try {
    const response = await fetch(`${API_BASE_URL}/gamification/action`, {
      method: 'POST',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ actionType })
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error recording gamification action:", error);
    return null;
  }
};

// ==========================================
// ADMIN GAMIFICATION APIs
// ==========================================

export const fetchAdminGamificationAnalytics = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/gamification/analytics`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching admin gamification analytics:", error);
    return null;
  }
};

export const fetchAdminAchievements = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/gamification/achievements`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching admin achievements:", error);
    return [];
  }
};

export const createAdminAchievement = async (data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/gamification/achievements`, {
      method: 'POST',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error creating achievement:", error);
    throw error;
  }
};

export const updateAdminAchievement = async (id, data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/gamification/achievements/${id}`, {
      method: 'PUT',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error updating achievement:", error);
    throw error;
  }
};

export const deleteAdminAchievement = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/gamification/achievements/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error deleting achievement:", error);
    throw error;
  }
};

export const fetchAdminXpRules = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/gamification/rules`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching XP rules:", error);
    return [];
  }
};

export const updateAdminXpRule = async (id, data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/gamification/rules/${id}`, {
      method: 'PUT',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error updating XP rule:", error);
    throw error;
  }
};

export const fetchAdminRewardCoupons = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/gamification/rewards`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching admin reward coupons:", error);
    return [];
  }
};

export const createAdminRewardCoupon = async (data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/gamification/rewards`, {
      method: 'POST',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error creating reward coupon:", error);
    throw error;
  }
};

export const deleteAdminRewardCoupon = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/gamification/rewards/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error deleting reward coupon:", error);
    throw error;
  }
};

// ==========================================
// TRAVELER SOCIAL PLATFORM APIs
// ==========================================

export const fetchSocialProfile = async (targetUserId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/social/profile/${targetUserId}`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching social profile:", error);
    return null;
  }
};

export const updateSocialProfile = async (data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/social/profile`, {
      method: 'PUT',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error updating social profile:", error);
    throw error;
  }
};

export const toggleFollowUser = async (targetUserId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/social/users/${targetUserId}/follow`, {
      method: 'POST',
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error toggling follow:", error);
    throw error;
  }
};

export const fetchSocialFeed = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/social/feed`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching social feed:", error);
    return [];
  }
};

export const createSocialPost = async (postData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/social/posts`, {
      method: 'POST',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(postData)
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error creating social post:", error);
    throw error;
  }
};

export const toggleLikePost = async (postId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/social/posts/${postId}/like`, {
      method: 'POST',
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error toggling post like:", error);
    throw error;
  }
};

export const addPostComment = async (postId, content, parentCommentId = null) => {
  try {
    const response = await fetch(`${API_BASE_URL}/social/posts/${postId}/comments`, {
      method: 'POST',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ content, parentCommentId })
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error adding comment:", error);
    throw error;
  }
};

export const fetchPostComments = async (postId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/social/posts/${postId}/comments`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching comments:", error);
    return [];
  }
};

export const toggleSavePost = async (postId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/social/posts/${postId}/save`, {
      method: 'POST',
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error saving post:", error);
    throw error;
  }
};

export const fetchActiveStories = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/social/stories`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching stories:", error);
    return [];
  }
};

export const publishTravelStory = async (storyData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/social/stories`, {
      method: 'POST',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(storyData)
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error publishing story:", error);
    throw error;
  }
};

export const fetchChatMessages = async (otherUserId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/social/messages/${otherUserId}`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching chat messages:", error);
    return [];
  }
};

export const sendChatMessage = async (receiverId, message) => {
  try {
    const response = await fetch(`${API_BASE_URL}/social/messages`, {
      method: 'POST',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ receiverId, message })
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error sending chat message:", error);
    throw error;
  }
};

export const fetchSocialNotifications = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/social/notifications`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching notifications:", error);
    return [];
  }
};

export const markSocialNotificationsRead = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/social/notifications/read`, {
      method: 'PUT',
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error marking notifications read:", error);
    return null;
  }
};

export const fetchTravelBlogs = async (category = '') => {
  try {
    let url = `${API_BASE_URL}/social/blogs`;
    if (category) url += `?category=${category}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching travel blogs:", error);
    return [];
  }
};

export const createTravelBlog = async (blogData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/social/blogs`, {
      method: 'POST',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(blogData)
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error creating travel blog:", error);
    throw error;
  }
};

export const fetchExploreData = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/social/explore`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching explore data:", error);
    return null;
  }
};

export const searchSocialAll = async (query) => {
  try {
    const response = await fetch(`${API_BASE_URL}/social/search?q=${encodeURIComponent(query)}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error searching social data:", error);
    return null;
  }
};

// ==========================================
// MULTI-CURRENCY APIs
// ==========================================

export const fetchExchangeRatess = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/currency/rates`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching exchange rates:", error);
    return null;
  }
};

export const fetchUserCurrency = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/currency/user-preference`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching user currency preference:", error);
    return null;
  }
};

export const saveUserCurrency = async (currency) => {
  try {
    const response = await fetch(`${API_BASE_URL}/currency/user-preference`, {
      method: 'POST',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ currency })
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error saving user currency preference:", error);
    throw error;
  }
};

export const refreshExchangeRatesAdmin = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/currency/rates/refresh`, {
      method: 'POST',
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error refreshing exchange rates:", error);
    throw error;
  }
};

// ==========================================
// GROUP TRIP PLANNER APIs
// ==========================================

export const fetchUserGroupTrips = async (userId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/group-trips/user/${userId}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching group trips:", error);
    return [];
  }
};

export const createGroupTrip = async (tripData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/group-trips`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(tripData)
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error creating group trip:", error);
    throw error;
  }
};

export const joinGroupTrip = async (userId, inviteCode) => {
  try {
    const response = await fetch(`${API_BASE_URL}/group-trips/join`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, inviteCode })
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error joining group trip:", error);
    throw error;
  }
};

export const proposeGroupActivity = async (tripId, activityData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/group-trips/${tripId}/activity`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(activityData)
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error proposing activity:", error);
    throw error;
  }
};

export const voteGroupActivity = async (tripId, activityId, userId, isUpvote) => {
  try {
    const response = await fetch(`${API_BASE_URL}/group-trips/${tripId}/activity/${activityId}/vote`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, isUpvote })
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error voting activity:", error);
    throw error;
  }
};

export const addGroupExpense = async (tripId, expenseData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/group-trips/${tripId}/expense`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(expenseData)
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error adding expense:", error);
    throw error;
  }
};

// ==========================================
// DIGITAL PASSPORT APIs
// ==========================================

export const fetchUserPassport = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/passport/me`, {
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching user passport:", error);
    return null;
  }
};

export const claimPassportStamp = async (stampId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/passport/claim/${stampId}`, {
      method: 'POST',
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error claiming passport stamp:", error);
    throw error;
  }
};

// ==========================================
// HOTEL SEARCH (THIRD-PARTY API + DB FALLBACK)
// ==========================================

export const searchHotelsWithFallback = async (query) => {
  if (!query || !query.trim()) {
    return { source: 'INTERNAL_DB', hotels: null };
  }
  const cleanQuery = encodeURIComponent(query.trim());
  try {
    // Call our Java Backend Proxy endpoint (handles CORS & OYO Headers)
    const response = await fetch(`${API_BASE_URL}/recommend/external-hotels?query=${cleanQuery}`);
    if (!response.ok) throw new Error(`Backend proxy returned status ${response.status}`);
    const data = await response.json();

    if (data && data.source === 'THIRD_PARTY_API' && data.hotels && data.hotels.length > 0) {
      return data;
    }
    throw new Error("No third-party hotels found via proxy");
  } catch (err) {
    console.warn("Backend external hotel proxy request failed. Falling back to internal DB:", err.message);
    return { source: 'INTERNAL_DB', hotels: null };
  }
};


