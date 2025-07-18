import { base64ToolFAQs } from '@/components/tools/development/Base64 Encoder/base64ToolFAQs';
import { uuidGeneratorFAQs } from '@/components/tools/development/UUID Generator/uuidGeneratorFAQs';
import { jwtDebuggerFAQs } from '@/components/tools/development/JWT Debugger/jwtDebuggerFAQs';
import { hashGeneratorFAQs } from '@/components/tools/development/Hash Generator/HashGeneratorFaq';
import { textDiffCheckerFAQs } from '@/components/tools/development/Text Diff Checker/textDiffCheckerFaqs';
import { colorConverterFAQs } from '@/components/tools/development/Color Converter/ColorConverterFAQs';
import { jsonFormatterFAQs } from '@/components/tools/development/Json Formatter/JsonFormatterFaqs';
import { urlEncoderFAQs } from '@/components/tools/development/URL Encoder/urlEncoderFaqs';

// Finance Tools FAQ Data
import { autoLoanCalculatorFAQs } from '@/components/tools/finance/Auto Loan Calculator/autoLoanCalculatorFAQs';
import { creditCardPayoffCalculatorFAQs } from '@/components/tools/finance/Credit Card Payoff Calculator/CreditCardPayoffCalculatorFaqs';
import { businessLoanCalculatorFAQs } from '@/components/tools/finance/Business Loan Calculator/BusinessLoanCalculatorFaqs';
import { personalLoanCalculatorFAQs } from '@/components/tools/finance/Personal Loan Calculator/PersonalLoanCalculatorFaqs';

const faqRegistry: Record<string, Array<{ question: string; answer: string }>> = {
  "base64-encoder-decoder": base64ToolFAQs,
  "uuid-generator": uuidGeneratorFAQs,
  "jwt-debugger": jwtDebuggerFAQs,
  "hash-generator": hashGeneratorFAQs,
  "text-diff-checker": textDiffCheckerFAQs,
  "color-converter": colorConverterFAQs,
  "json-formatter": jsonFormatterFAQs,
  "url-encoder-decoder": urlEncoderFAQs,
  
  // Finance Tools
  "auto-loan-calculator": autoLoanCalculatorFAQs,
  "credit-card-payoff-calculator": creditCardPayoffCalculatorFAQs,
  "business-loan-calculator": businessLoanCalculatorFAQs,
  "personal-loan-calculator": personalLoanCalculatorFAQs,
};

export const getToolFaqData = (toolId: string): Array<{ question: string; answer: string }> | null => {
  return faqRegistry[toolId] || null;
};
