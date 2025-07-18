import React from 'react';
import Base64Tool from '@/components/tools/development/Base64 Encoder/Base64Tool';
import UuidGeneratorTool from '@/components/tools/development/UUID Generator/UuidGeneratorTool';
import JwtDebuggerTool from '@/components/tools/development/JWT Debugger/JwtDebugger';
import HashGenerator from '@/components/tools/development/Hash Generator/HashGenerator';
import TextDiffChecker from '@/components/tools/development/Text Diff Checker/TextDiffChecker';
import ColorConverterTool from '@/components/tools/development/Color Converter/ColorConverterTool';
import JsonFormatter from '@/components/tools/development/Json Formatter/JsonFormatter';
import UrlEncoder from '@/components/tools/development/URL Encoder/UrlEncoder';

// Finance Tools
import AutoLoanCalculator from '@/components/tools/finance/Auto Loan Calculator/AutoLoanCalculator';
import CreditCardPayoffCalculator from '@/components/tools/finance/Credit Card Payoff Calculator/CreditCardPayoffCalculator';
import BusinessLoanCalculator from '@/components/tools/finance/Business Loan Calculator/BusinessLoanCalculator';
import CAGRCalculator from '@/components/tools/finance/CAGR Calculator/CAGRCalculator';
import CapitalGainsTaxCalculator from '@/components/tools/finance/Capital Gain Tax Calculator/CapitalGainsTaxCalculator';
import BalanceTransferCalculator from '@/components/tools/finance/Balance Transfer Calculator/BalanceTransferCalculator';
import AFRCalculator from '@/components/tools/finance/AFR Calculator/AFRCalculator';
import APYCalculator from '@/components/tools/finance/APY Calculator/APYCalculator';
import CDCalculator from '@/components/tools/finance/CD Calculator/CDCalculator';
import CreditScoreSimulator from '@/components/tools/finance/Credit Score Simulator/CreditScoreSimulator';
import PersonalLoanCalculator from '../tools/finance/Personal Loan Calculator/PersonalLoanCalculator';

const toolListRegistry: Record<string, React.ComponentType> = {
  "base64-encoder-decoder": Base64Tool,
  "uuid-generator": UuidGeneratorTool,
  "jwt-debugger": JwtDebuggerTool,
  "hash-generator": HashGenerator,
  "text-diff-checker": TextDiffChecker,
  "color-converter": ColorConverterTool,
  "json-formatter": JsonFormatter,
  "url-encoder-decoder": UrlEncoder,
  
  // Finance Tools
  "auto-loan-calculator": AutoLoanCalculator,
  "credit-card-payoff-calculator": CreditCardPayoffCalculator,
  "business-loan-calculator": BusinessLoanCalculator,
  "cagr-calculator": CAGRCalculator,
  "capital-gains-tax-calculator": CapitalGainsTaxCalculator,
  "balance-transfer-calculator": BalanceTransferCalculator,
  "applicable-federal-rate-calculator": AFRCalculator,
  "annual-percentage-yield-calculator": APYCalculator,
  "certificate-of-deposit-calculator": CDCalculator,
  "credit-score-simulator": CreditScoreSimulator,
  "personal-loan-calculator": PersonalLoanCalculator,
};

export const getToolComponent = (toolId: string): React.ComponentType | null => {
  return toolListRegistry[toolId] || null;
};
