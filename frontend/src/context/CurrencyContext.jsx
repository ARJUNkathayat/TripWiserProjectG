import React, { createContext, useState, useEffect, useContext } from 'react';
import { fetchExchangeRates, fetchUserCurrency, saveUserCurrency } from '../services/api';
import { AuthContext } from './AuthContext';

export const CurrencyContext = createContext();

const CURRENCY_SYMBOLS = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  GBP: '£',
  AED: 'د.إ',
  JPY: '¥',
  AUD: 'A$',
  CAD: 'C$',
  SGD: 'S$'
};

// Match country code/timezone to supported currency
const detectPreferredCurrency = () => {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (!tz) return 'INR';

    if (tz.includes('Calcutta') || tz.includes('Asia/Kolkata') || tz.includes('India')) return 'INR';
    if (tz.includes('Europe/London') || tz.includes('GB')) return 'GBP';
    if (tz.includes('Europe')) return 'EUR';
    if (tz.includes('Dubai') || tz.includes('Asia/Dubai') || tz.includes('Asia/Abu_Dhabi')) return 'AED';
    if (tz.includes('Tokyo') || tz.includes('Asia/Tokyo') || tz.includes('Japan')) return 'JPY';
    if (tz.includes('Sydney') || tz.includes('Melbourne') || tz.includes('Australia')) return 'AUD';
    if (tz.includes('Toronto') || tz.includes('Vancouver') || tz.includes('Canada')) return 'CAD';
    if (tz.includes('Singapore')) return 'SGD';

    return 'USD'; // Default fallback international
  } catch (e) {
    return 'USD';
  }
};

export const CurrencyProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');
  const [exchangeRates, setExchangeRates] = useState({});
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    loadExchangeRates();
  }, []);

  useEffect(() => {
    if (user) {
      loadUserPreference();
    } else {
      // Auto-detect currency on first visit for guest users
      const stored = localStorage.getItem('tripwiser_currency');
      if (stored) {
        setSelectedCurrency(stored);
      } else {
        const detected = detectPreferredCurrency();
        setSelectedCurrency(detected);
        localStorage.setItem('tripwiser_currency', detected);
      }
    }
  }, [user]);

  const loadExchangeRates = async () => {
    const data = await fetchExchangeRates();
    if (data && data.rates) {
      setExchangeRates(data.rates);
      setLastUpdated(data.lastUpdated);
    }
  };

  const loadUserPreference = async () => {
    const pref = await fetchUserCurrency();
    if (pref && pref.selectedCurrency) {
      setSelectedCurrency(pref.selectedCurrency);
      localStorage.setItem('tripwiser_currency', pref.selectedCurrency);
    }
  };

  const changeCurrency = async (currency) => {
    setSelectedCurrency(currency);
    localStorage.setItem('tripwiser_currency', currency);
    if (user) {
      try {
        await saveUserCurrency(currency);
      } catch (err) {
        console.error("Failed to sync currency selection to profile", err);
      }
    }
  };

  const convertPrice = (priceInINR) => {
    if (priceInINR == null) return 0;
    if (selectedCurrency === 'INR') return priceInINR;
    const rate = exchangeRates[selectedCurrency] || 1.0;
    return priceInINR * rate;
  };

  const formatPrice = (priceInINR) => {
    const converted = convertPrice(priceInINR);
    const symbol = CURRENCY_SYMBOLS[selectedCurrency] || '₹';
    
    // Decimals configuration (e.g. JPY has no sub-units, others have 2 decimals or 0 for clean display)
    const decimals = (selectedCurrency === 'JPY') ? 0 : 0; // Keeping it standard round for clean travel UI

    return `${symbol}${converted.toLocaleString(undefined, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    })}`;
  };

  const getExchangeRate = (currency) => {
    return exchangeRates[currency] || 1.0;
  };

  return (
    <CurrencyContext.Provider value={{
      selectedCurrency,
      exchangeRates,
      lastUpdated,
      symbols: CURRENCY_SYMBOLS,
      changeCurrency,
      convertPrice,
      formatPrice,
      getExchangeRate
    }}>
      {children}
    </CurrencyContext.Provider>
  );
};
