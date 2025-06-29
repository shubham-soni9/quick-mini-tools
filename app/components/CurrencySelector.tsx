"use client";

import { useState, useEffect } from 'react';
import cc from 'currency-codes';
import { countries } from 'countries-list';
import { getCurrencySymbol } from './utils/currencyUtils';

interface CurrencySelectorProps {
  selectedCurrency: string;
  onCurrencyChange: (currency: string) => void;
  className?: string;
}

interface CurrencyOption {
  code: string;
  currency: string;
  countries: string[];
  symbol?: string;
}

const CurrencySelector = ({ selectedCurrency, onCurrencyChange, className = "" }: CurrencySelectorProps) => {
  const [currencies, setCurrencies] = useState<CurrencyOption[]>([]);
  const [userCountry, setUserCountry] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  // Get all currencies and format them
  useEffect(() => {
    const allCurrencies = cc.codes().map(code => {
      const currencyData = cc.code(code);
      if (currencyData) {
        return {
          code: currencyData.code,
          currency: currencyData.currency,
          countries: currencyData.countries,
          symbol: getCurrencySymbol(currencyData.code)
        };
      }
      return null;
    }).filter(Boolean) as CurrencyOption[];

    setCurrencies(allCurrencies);
    setIsLoading(false);
  }, []);

  // Detect user's country and set default currency
  useEffect(() => {
    const detectUserCountry = async () => {
      try {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        const countryCode = data.country_code?.toLowerCase();
        
        if (countryCode) {
          setUserCountry(countryCode);
          
          // Find currency for the detected country
          const countryCurrency = currencies.find(curr => 
            curr.countries.some(country => 
              country.toLowerCase() === countryCode || 
              country.toLowerCase() === getCountryName(countryCode)
            )
          );
          
          if (countryCurrency && selectedCurrency === 'INR') {
            onCurrencyChange(countryCurrency.code);
          }
        }
      } catch (error) {
        console.log('Could not detect user country, using default INR');
      }
    };

    if (currencies.length > 0) {
      detectUserCountry();
    }
  }, [currencies, selectedCurrency, onCurrencyChange]);

  // Get country name from country code
  const getCountryName = (countryCode: string): string => {
    const countryData = (countries as any)[countryCode.toUpperCase()];
    return countryData?.name?.toLowerCase() || countryCode;
  };

  // Get current currency data
  const currentCurrency = currencies.find(curr => curr.code === selectedCurrency);

  if (isLoading) {
    return (
      <div className={`form-control ${className}`}>
        <label className="label">
          <span className="label-text font-medium text-base-content">Currency</span>
        </label>
        <div className="select select-bordered w-full">
          <div className="flex items-center justify-center py-2">
            <span className="loading loading-spinner loading-sm"></span>
            <span className="ml-2 text-sm">Loading currencies...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`form-control ${className}`}>
      <label className="label">
        <span className="label-text font-medium text-base-content">Currency</span>
        {userCountry && (
          <span className="label-text-alt text-base-content/60">
            Detected: {getCountryName(userCountry)}
          </span>
        )}
      </label>
      <select
        value={selectedCurrency}
        onChange={(e) => onCurrencyChange(e.target.value)}
        className="select select-bordered w-full"
      >
        {currencies.map((currency) => (
          <option key={currency.code} value={currency.code}>
            {currency.symbol} {currency.code} - {currency.currency}
          </option>
        ))}
      </select>
      {currentCurrency && (
        <div className="mt-1 text-xs text-base-content/50">
          Used in: {currentCurrency.countries.slice(0, 3).join(', ')}
          {currentCurrency.countries.length > 3 && ` and ${currentCurrency.countries.length - 3} more countries`}
        </div>
      )}
    </div>
  );
};

export default CurrencySelector; 