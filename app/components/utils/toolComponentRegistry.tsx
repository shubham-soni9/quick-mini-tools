import React from 'react';

// Import PersonalLoanCalculator and related components
import PersonalLoanCalculator from '@/app/components/tools/finance/Personal Loan Calculator/PersonalLoanCalculator';
import PersonalLoanCalculatorAbout from '@/app/components/tools/finance/Personal Loan Calculator/PersonalLoanCalculatorAbout';
import { personalLoanCalculatorFAQs } from '@/app/components/tools/finance/Personal Loan Calculator/PersonalLoanCalcuatatorFaqs';
import MortgageCalculator from '../tools/finance/Mortgage Calculator/MortgageCalculator';
import { mortgageCalculatorFAQs } from '../tools/finance/Mortgage Calculator/mortgageCalculatorFAQs';
import MortgageCalculatorAbout from '../tools/finance/Mortgage Calculator/MortgageCalculatorAbout';
import { base64ToolFAQs } from '../tools/development/Base64 Encoder/base64ToolFAQs';
import Base64Tool from '../tools/development/Base64 Encoder/Base64Tool';
import Base64EncoderAbout from '../tools/development/Base64 Encoder/Base64EncoderAbout';
import UUIDGeneratorAbout from '../tools/development/UUID Generator/UUIDGeneratorAbout';
import UuidGeneratorTool from '../tools/development/UUID Generator/UuidGeneratorTool';
import { uuidGeneratorFAQs } from '../tools/development/UUID Generator/uuidGeneratorFAQs';
import JwtDebuggerTool from '../tools/development/JWT Debugger/JwtDebugger';
import { jwtDebuggerFAQs } from '../tools/development/JWT Debugger/jwtDebuggerFAQs';
import JwtDebuggerAbout from '../tools/development/JWT Debugger/JwtDebuggerAbout';

// Component registry mapping - starting with just PersonalLoanCalculator
const componentRegistry: Record<string, React.ComponentType> = {
  "personal-loan-calculator-online": PersonalLoanCalculator,
  "mortgage-calculator-online": MortgageCalculator,
  "base64-encoder-decoder-online": Base64Tool,
  "uuid-generator-online-tool": UuidGeneratorTool,
  "jwt-debugger-online": JwtDebuggerTool,
};

// Function to get component by tool ID
export const getToolComponent = (toolId: string): React.ComponentType | null => {
  return componentRegistry[toolId] || null;
};

// Function to check if component exists
export const hasToolComponent = (toolId: string): boolean => {
  return toolId in componentRegistry;
};

// Function to get About component by tool ID
export const getToolAboutComponent = (toolId: string): React.ComponentType | null => {
  const aboutComponents: Record<string, React.ComponentType> = {
    "personal-loan-calculator-online": PersonalLoanCalculatorAbout,
    "mortgage-calculator-online": MortgageCalculatorAbout,
    "base64-encoder-decoder-online": Base64EncoderAbout,
    "uuid-generator-online-tool": UUIDGeneratorAbout,
    "jwt-debugger-online": JwtDebuggerAbout,
    };
  return aboutComponents[toolId] || null;
};

// Function to get FAQ data by tool ID
export const getToolFaqData = (toolId: string): any[] | null => {
  const faqData: Record<string, any[]> = {
    "personal-loan-calculator-online": personalLoanCalculatorFAQs,
    "mortgage-calculator-online": mortgageCalculatorFAQs,
    "base64-encoder-decoder-online": base64ToolFAQs,
    "uuid-generator-online-tool": uuidGeneratorFAQs,
    "jwt-debugger-online": jwtDebuggerFAQs,
  };
  return faqData[toolId] || null;
}; 