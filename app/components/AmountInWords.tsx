import { ToWords } from 'to-words';

interface AmountInWordsProps {
  amount: number;
  currency?: string;
  className?: string;
}

interface CurrencyConfig {
  localeCode: string;
  converterOptions: {
    currency: boolean;
    ignoreDecimal: boolean;
    ignoreZeroCurrency: boolean;
    doNotAddOnly: boolean;
    currencyOptions: {
      name: string;
      plural: string;
      symbol: string;
      fractionalUnit: {
        name: string;
        plural: string;
        symbol: string;
      };
    };
  };
}

const AmountInWords = ({ amount, currency = 'INR', className = "text-xs text-base-content/60 mt-1" }: AmountInWordsProps) => {
  // Get currency configuration based on currency code
  const getCurrencyConfig = (currencyCode: string): CurrencyConfig => {
    const configs: { [key: string]: CurrencyConfig } = {
      'INR': {
        localeCode: 'en-IN',
        converterOptions: {
          currency: true,
          ignoreDecimal: false,
          ignoreZeroCurrency: false,
          doNotAddOnly: false,
          currencyOptions: {
            name: 'Rupee',
            plural: 'Rupees',
            symbol: '₹',
            fractionalUnit: {
              name: 'Paisa',
              plural: 'Paise',
              symbol: '',
            },
          },
        },
      },
      'USD': {
        localeCode: 'en-US',
        converterOptions: {
          currency: true,
          ignoreDecimal: false,
          ignoreZeroCurrency: false,
          doNotAddOnly: false,
          currencyOptions: {
            name: 'Dollar',
            plural: 'Dollars',
            symbol: '$',
            fractionalUnit: {
              name: 'Cent',
              plural: 'Cents',
              symbol: '',
            },
          },
        },
      },
      'EUR': {
        localeCode: 'en-GB',
        converterOptions: {
          currency: true,
          ignoreDecimal: false,
          ignoreZeroCurrency: false,
          doNotAddOnly: false,
          currencyOptions: {
            name: 'Euro',
            plural: 'Euros',
            symbol: '€',
            fractionalUnit: {
              name: 'Cent',
              plural: 'Cents',
              symbol: '',
            },
          },
        },
      },
      'GBP': {
        localeCode: 'en-GB',
        converterOptions: {
          currency: true,
          ignoreDecimal: false,
          ignoreZeroCurrency: false,
          doNotAddOnly: false,
          currencyOptions: {
            name: 'Pound',
            plural: 'Pounds',
            symbol: '£',
            fractionalUnit: {
              name: 'Penny',
              plural: 'Pence',
              symbol: '',
            },
          },
        },
      },
    };

    return configs[currencyCode] || configs['INR']; // Default to INR if currency not supported
  };

  if (amount <= 0) return null;

  try {
    const config = getCurrencyConfig(currency);
    const toWords = new ToWords(config);
    const words = toWords.convert(amount, { currency: true });
    
    return (
      <p className={className}>
        {words}
      </p>
    );
  } catch {
    return null;
  }
};

export default AmountInWords; 