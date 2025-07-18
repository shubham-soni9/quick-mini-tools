import React from 'react';
import Base64EncoderAbout from '@/components/tools/development/Base64 Encoder/Base64EncoderAbout';
import UUIDGeneratorAbout from '@/components/tools/development/UUID Generator/UUIDGeneratorAbout';
import JwtDebuggerAbout from '@/components/tools/development/JWT Debugger/JwtDebuggerAbout';
import HashGeneratorAbout from '@/components/tools/development/Hash Generator/HashGeneratorAbout';
import TextDiffCheckerAbout from '@/components/tools/development/Text Diff Checker/TextDiffCheckerAbout';
import ColorConverterAbout from '@/components/tools/development/Color Converter/ColorConverterAbout';
import JsonFormatterAbout from '@/components/tools/development/Json Formatter/JsonFormatterAbout';
import UrlEncoderAbout from '@/components/tools/development/URL Encoder/UrlEncoderAbout';

// Finance Tools About Components
import AutoLoanCalculatorAbout from '@/components/tools/finance/Auto Loan Calculator/AutoLoanCalculatorAbout';
import CreditCardPayoffCalculatorAbout from '@/components/tools/finance/Credit Card Payoff Calculator/CreditCardPayoffCalculatorAbout';
import BusinessLoanCalculatorAbout from '@/components/tools/finance/Business Loan Calculator/BusinessLoanCalculatorAbout';
import PersonalLoanCalculatorAbout from '../tools/finance/Personal Loan Calculator/PersonalLoanCalculatorAbout';

const aboutRegistry: Record<string, React.ComponentType> = {
  "base64-encoder-decoder": Base64EncoderAbout,
  "uuid-generator": UUIDGeneratorAbout,
  "jwt-debugger": JwtDebuggerAbout,
  "hash-generator": HashGeneratorAbout,
  "text-diff-checker": TextDiffCheckerAbout,
  "color-converter": ColorConverterAbout,
  "json-formatter": JsonFormatterAbout,
  "url-encoder-decoder": UrlEncoderAbout,
  
  // Finance Tools
  "auto-loan-calculator": AutoLoanCalculatorAbout,
  "credit-card-payoff-calculator": CreditCardPayoffCalculatorAbout,
  "business-loan-calculator": BusinessLoanCalculatorAbout,
  "personal-loan-calculator": PersonalLoanCalculatorAbout,
};

export const getToolAboutComponent = (toolId: string): React.ComponentType | null => {
  return aboutRegistry[toolId] || null;
};
