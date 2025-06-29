import { ToWords } from 'to-words';

interface AmountInWordsProps {
  amount: number;
  className?: string;
}

const AmountInWords = ({ amount, className = "text-xs text-base-content/60 mt-1" }: AmountInWordsProps) => {
  const toWords = new ToWords({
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
  });

  if (amount <= 0) return null;

  try {
    const words = toWords.convert(amount, { currency: true });
    return (
      <p className={className}>
        {words}
      </p>
    );
  } catch (error) {
    return null;
  }
};

export default AmountInWords; 