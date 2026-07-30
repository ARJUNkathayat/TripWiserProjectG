import React, { useState, useEffect } from 'react';
import { ArrowLeftRight, RefreshCw } from 'lucide-react';
import { fetchExchangeRates } from '../services/api';
import './CurrencyConverter.css';

const CURRENCIES = [
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', flag: '🇮🇳' },
  { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧' },
  { code: 'THB', name: 'Thai Baht', symbol: '฿', flag: '🇹🇭' },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', flag: '🇸🇬' },
  { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ', flag: '🇦🇪' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', flag: '🇯🇵' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺' },
];

const CurrencyConverter = () => {
  const [amount, setAmount] = useState(1000);
  const [fromCurrency, setFromCurrency] = useState('INR');
  const [toCurrency, setToCurrency] = useState('USD');
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRates();
  }, []);

  const loadRates = async () => {
    setLoading(true);
    const data = await fetchExchangeRates('INR');
    setRates(data);
    setLoading(false);
  };

  const convert = () => {
    if (!rates || !amount) return '—';

    // Convert from source currency to INR first, then to target
    const inrAmount = fromCurrency === 'INR' ? amount : amount / rates[fromCurrency];
    const result = toCurrency === 'INR' ? inrAmount : inrAmount * rates[toCurrency];

    return result.toFixed(2);
  };

  const swap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const getFlag = (code) => CURRENCIES.find(c => c.code === code)?.flag || '';
  const getSymbol = (code) => CURRENCIES.find(c => c.code === code)?.symbol || '';

  return (
    <div className="currency-widget glass-panel">
      <div className="currency-header">
        <h3>Currency Converter</h3>
        <button className="currency-refresh" onClick={loadRates} disabled={loading} title="Refresh rates">
          <RefreshCw size={14} className={loading ? 'spinning' : ''} />
        </button>
      </div>

      <div className="currency-body">
        <div className="currency-input-group">
          <label>{getFlag(fromCurrency)} From</label>
          <div className="currency-input-row">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
              className="currency-amount"
              min="0"
            />
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="currency-select"
            >
              {CURRENCIES.map(c => (
                <option key={c.code} value={c.code}>{c.code}</option>
              ))}
            </select>
          </div>
        </div>

        <button className="currency-swap-btn" onClick={swap} title="Swap currencies">
          <ArrowLeftRight size={16} />
        </button>

        <div className="currency-input-group">
          <label>{getFlag(toCurrency)} To</label>
          <div className="currency-input-row">
            <div className="currency-result">{loading ? '...' : `${getSymbol(toCurrency)} ${convert()}`}</div>
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="currency-select"
            >
              {CURRENCIES.map(c => (
                <option key={c.code} value={c.code}>{c.code}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {rates && (
        <div className="currency-rate-info">
          1 {fromCurrency} = {fromCurrency === 'INR'
            ? (rates[toCurrency] || 0).toFixed(4)
            : (1 / (rates[fromCurrency] || 1) * (rates[toCurrency] || 1)).toFixed(4)
          } {toCurrency}
        </div>
      )}
    </div>
  );
};

export default CurrencyConverter;
