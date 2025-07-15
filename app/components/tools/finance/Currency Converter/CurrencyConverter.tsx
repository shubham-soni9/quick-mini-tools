"use client";

import { useState, useEffect } from "react";
import { getToolById } from "@/tools-categories";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

interface Currency {
  code: string;
  name: string;
  symbol: string;
  flag: string;
}

interface ConversionResult {
  fromAmount: number;
  toAmount: number;
  fromCurrency: string;
  toCurrency: string;
  exchangeRate: number;
  isValid: boolean;
  error?: string;
}

// Sample exchange rates (for demonstration purposes)
const SAMPLE_RATES: { [key: string]: number } = {
  'USD': 1.0,
  'EUR': 0.85,
  'GBP': 0.73,
  'JPY': 110.0,
  'AUD': 1.35,
  'CAD': 1.25,
  'CHF': 0.92,
  'CNY': 6.45,
  'SEK': 8.65,
  'NZD': 1.45,
  'MXN': 20.5,
  'SGD': 1.35,
  'HKD': 7.75,
  'NOK': 8.85,
  'KRW': 1150.0,
  'TRY': 5.5,
  'INR': 74.5,
  'BRL': 5.25,
  'ZAR': 14.5,
  'RUB': 60.0,
  'PLN': 3.85,
  'CZK': 21.5,
  'HUF': 305.0
};

const CURRENCIES = [
  { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', flag: '🇯🇵' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', flag: '🇨🇦' },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', flag: '🇨🇭' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', flag: '🇨🇳' },
  { code: 'SEK', name: 'Swedish Krona', symbol: 'kr', flag: '🇸🇪' },
  { code: 'NZD', name: 'New Zealand Dollar', symbol: 'NZ$', flag: '🇳🇿' },
  { code: 'MXN', name: 'Mexican Peso', symbol: '$', flag: '🇲🇽' },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', flag: '🇸🇬' },
  { code: 'HKD', name: 'Hong Kong Dollar', symbol: 'HK$', flag: '🇭🇰' },
  { code: 'NOK', name: 'Norwegian Krone', symbol: 'kr', flag: '🇳🇴' },
  { code: 'KRW', name: 'South Korean Won', symbol: '₩', flag: '🇰🇷' },
  { code: 'TRY', name: 'Turkish Lira', symbol: '₺', flag: '🇹🇷' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', flag: '🇮🇳' },
  { code: 'BRL', name: 'Brazilian Real', symbol: 'R$', flag: '🇧🇷' },
  { code: 'ZAR', name: 'South African Rand', symbol: 'R', flag: '🇿🇦' },
  { code: 'RUB', name: 'Russian Ruble', symbol: '₽', flag: '🇷🇺' },
  { code: 'PLN', name: 'Polish Złoty', symbol: 'zł', flag: '🇵🇱' },
  { code: 'CZK', name: 'Czech Koruna', symbol: 'Kč', flag: '🇨🇿' },
  { code: 'HUF', name: 'Hungarian Forint', symbol: 'Ft', flag: '🇭🇺' }
];

export default function CurrencyConverter() {
  const [fromAmount, setFromAmount] = useState<string>("100");
  const [fromCurrency, setFromCurrency] = useState<string>("USD");
  const [toCurrency, setToCurrency] = useState<string>("EUR");
  const [result, setResult] = useState<ConversionResult>({
    fromAmount: 100,
    toAmount: 85,
    fromCurrency: "USD",
    toCurrency: "EUR",
    exchangeRate: 0.85,
    isValid: true
  });
  const [copied, setCopied] = useState<null | "from" | "to">(null);
  const [showHistory, setShowHistory] = useState(false);
  const [conversionHistory, setConversionHistory] = useState<ConversionResult[]>([]);

  const convertCurrency = (amount: number, from: string, to: string): ConversionResult => {
    if (amount <= 0) {
      return {
        fromAmount: 0,
        toAmount: 0,
        fromCurrency: from,
        toCurrency: to,
        exchangeRate: 0,
        isValid: false,
        error: "Amount must be greater than 0"
      };
    }

    const fromRate = SAMPLE_RATES[from];
    const toRate = SAMPLE_RATES[to];

    if (!fromRate || !toRate) {
      return {
        fromAmount: amount,
        toAmount: 0,
        fromCurrency: from,
        toCurrency: to,
        exchangeRate: 0,
        isValid: false,
        error: "Invalid currency selected"
      };
    }

    // Convert to USD first, then to target currency
    const usdAmount = amount / fromRate;
    const convertedAmount = usdAmount * toRate;
    const exchangeRate = toRate / fromRate;

    return {
      fromAmount: amount,
      toAmount: Math.round(convertedAmount * 100) / 100,
      fromCurrency: from,
      toCurrency: to,
      exchangeRate: Math.round(exchangeRate * 10000) / 10000,
      isValid: true
    };
  };

  const handleConvert = () => {
    const amount = parseFloat(fromAmount);
    if (isNaN(amount)) {
      setResult({
        fromAmount: 0,
        toAmount: 0,
        fromCurrency,
        toCurrency,
        exchangeRate: 0,
        isValid: false,
        error: "Please enter a valid amount"
      });
      return;
    }

    const conversionResult = convertCurrency(amount, fromCurrency, toCurrency);
    setResult(conversionResult);
    
    if (conversionResult.isValid) {
      setConversionHistory(prev => [conversionResult, ...prev.slice(0, 9)]);
    }
  };

  useEffect(() => {
    if (fromAmount) {
      handleConvert();
    }
  }, [handleConvert, fromAmount, fromCurrency, toCurrency]);

  const copyToClipboard = (type: "from" | "to") => {
    const currency = type === "from" ? fromCurrency : toCurrency;
    const amount = type === "from" ? result.fromAmount : result.toAmount;
    const currencyInfo = CURRENCIES.find(c => c.code === currency);
    const text = `${currencyInfo?.symbol || currency}${amount.toLocaleString()}`;
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const getCurrencyInfo = (code: string) => {
    return CURRENCIES.find(c => c.code === code);
  };

  // Chart data
  const exchangeRateComparison = CURRENCIES.slice(0, 10).map(currency => ({
    currency: currency.code,
    rate: SAMPLE_RATES[currency.code] || 0,
    flag: currency.flag
  }));

  const conversionBreakdown = [
    { name: 'From Amount', value: result.fromAmount, fill: '#8884d8' },
    { name: 'Exchange Rate', value: result.exchangeRate * 100, fill: '#82ca9d' },
    { name: 'To Amount', value: result.toAmount, fill: '#ffc658' }
  ];

  const popularConversions = [
    { from: 'USD', to: 'EUR', amount: 100 },
    { from: 'EUR', to: 'GBP', amount: 100 },
    { from: 'USD', to: 'JPY', amount: 100 },
    { from: 'GBP', to: 'USD', amount: 100 },
    { from: 'USD', to: 'CAD', amount: 100 },
    { from: 'EUR', to: 'CHF', amount: 100 }
  ];

  const tool = getToolById("currency-converter-online");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Currency Converter
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Convert between global currencies using sample exchange rates
            </p>
            
            {/* From Currency */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">From</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={fromAmount}
                  onChange={(e) => setFromAmount(e.target.value)}
                  className="input input-bordered flex-1"
                  placeholder="Enter amount"
                  min="0"
                  step="0.01"
                />
                <select
                  value={fromCurrency}
                  onChange={(e) => setFromCurrency(e.target.value)}
                  className="select select-bordered"
                >
                  {CURRENCIES.map(currency => (
                    <option key={currency.code} value={currency.code}>
                      {currency.flag} {currency.code}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center">
              <button
                onClick={swapCurrencies}
                className="btn btn-circle btn-sm btn-ghost"
              >
                ⇅
              </button>
            </div>

            {/* To Currency */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">To</span>
              </label>
              <select
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
                className="select select-bordered w-full"
              >
                {CURRENCIES.map(currency => (
                  <option key={currency.code} value={currency.code}>
                    {currency.flag} {currency.code}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="divider"></div>
            
            {/* Results */}
            {result.isValid && (
              <div className="space-y-3">
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <div className="text-2xl font-bold text-primary">
                    {getCurrencyInfo(result.fromCurrency)?.symbol}{result.fromAmount.toLocaleString()} = {getCurrencyInfo(result.toCurrency)?.symbol}{result.toAmount.toLocaleString()}
                  </div>
                  <div className="text-sm text-base-content/70 mt-1">
                    1 {result.fromCurrency} = {result.exchangeRate} {result.toCurrency}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-center p-2 bg-base-200 rounded">
                    <div className="text-sm text-base-content/70">From</div>
                    <div className="text-lg font-bold">
                      {getCurrencyInfo(result.fromCurrency)?.symbol}{result.fromAmount.toLocaleString()}
                    </div>
                    <button
                      onClick={() => copyToClipboard("from")}
                      className="btn btn-xs btn-ghost mt-1"
                    >
                      {copied === "from" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                  <div className="text-center p-2 bg-base-200 rounded">
                    <div className="text-sm text-base-content/70">To</div>
                    <div className="text-lg font-bold">
                      {getCurrencyInfo(result.toCurrency)?.symbol}{result.toAmount.toLocaleString()}
                    </div>
                    <button
                      onClick={() => copyToClipboard("to")}
                      className="btn btn-xs btn-ghost mt-1"
                    >
                      {copied === "to" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {result.error && (
              <div className="alert alert-error">
                <span>{result.error}</span>
              </div>
            )}

            {/* Quick Examples */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Quick Examples</span>
              </label>
              <div className="flex flex-wrap gap-2">
                <button onClick={() => { setFromAmount("100"); setFromCurrency("USD"); setToCurrency("EUR"); }} className="btn btn-outline btn-xs">$100 → €</button>
                <button onClick={() => { setFromAmount("50"); setFromCurrency("EUR"); setToCurrency("GBP"); }} className="btn btn-outline btn-xs">€50 → £</button>
                <button onClick={() => { setFromAmount("1000"); setFromCurrency("USD"); setToCurrency("JPY"); }} className="btn btn-outline btn-xs">$1000 → ¥</button>
                <button onClick={() => { setFromAmount("200"); setFromCurrency("GBP"); setToCurrency("USD"); }} className="btn btn-outline btn-xs">£200 → $</button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          {/* Exchange Rate Chart */}
          {result.isValid && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Exchange Rate Comparison</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={exchangeRateComparison}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="currency" />
                      <YAxis />
                      <Tooltip formatter={(value) => [value, 'Rate vs USD']} />
                      <Bar dataKey="rate" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Popular Conversions */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Popular Conversions</h3>
              <div className="overflow-x-auto">
                <table className="table table-zebra w-full">
                  <thead>
                    <tr>
                      <th>From</th>
                      <th>To</th>
                      <th>Amount</th>
                      <th>Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {popularConversions.map((conv, index) => {
                      const conversion = convertCurrency(conv.amount, conv.from, conv.to);
                      const fromInfo = getCurrencyInfo(conv.from);
                      const toInfo = getCurrencyInfo(conv.to);
                      return (
                        <tr key={index}>
                          <td className="font-medium">{fromInfo?.flag} {conv.from}</td>
                          <td className="font-medium">{toInfo?.flag} {conv.to}</td>
                          <td className="font-mono">{fromInfo?.symbol}{conv.amount}</td>
                          <td className="font-mono">{toInfo?.symbol}{conversion.toAmount}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Conversion History */}
      {conversionHistory.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Recent Conversions</h3>
              <button
                onClick={() => setShowHistory(!showHistory)}
                className="btn btn-ghost btn-sm"
              >
                {showHistory ? "Hide" : "Show"} History
              </button>
            </div>
            {showHistory && (
              <div className="overflow-x-auto">
                <table className="table table-zebra w-full">
                  <thead>
                    <tr>
                      <th>From</th>
                      <th>To</th>
                      <th>Amount</th>
                      <th>Result</th>
                      <th>Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {conversionHistory.map((item, index) => {
                      const fromInfo = getCurrencyInfo(item.fromCurrency);
                      const toInfo = getCurrencyInfo(item.toCurrency);
                      return (
                        <tr key={index}>
                          <td className="font-mono">{fromInfo?.symbol}{item.fromAmount}</td>
                          <td className="font-mono">{toInfo?.symbol}{item.toAmount}</td>
                          <td className="font-mono">{item.fromCurrency}</td>
                          <td className="font-mono">{item.toCurrency}</td>
                          <td className="font-mono">{item.exchangeRate}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
      
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">Currency Exchange</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Currency exchange rates fluctuate constantly based on market conditions, economic indicators, and geopolitical events. This converter uses sample rates for demonstration purposes.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Major Currencies:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• USD - US Dollar (World's reserve currency)</li>
                  <li>• EUR - Euro (European Union)</li>
                  <li>• GBP - British Pound (United Kingdom)</li>
                  <li>• JPY - Japanese Yen (Japan)</li>
                  <li>• CAD - Canadian Dollar (Canada)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Exchange Rate Factors:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Economic indicators (GDP, inflation)</li>
                  <li>• Interest rates and monetary policy</li>
                  <li>• Political stability and events</li>
                  <li>• Trade balances and deficits</li>
                  <li>• Market speculation and sentiment</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}
    </div>
  );
} 