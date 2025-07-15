import React from 'react';

// Import PersonalLoanCalculator and related components
import { base64ToolFAQs } from '../tools/development/Base64 Encoder/base64ToolFAQs';
import Base64Tool from '../tools/development/Base64 Encoder/Base64Tool';
import Base64EncoderAbout from '../tools/development/Base64 Encoder/Base64EncoderAbout';
import UUIDGeneratorAbout from '../tools/development/UUID Generator/UUIDGeneratorAbout';
import UuidGeneratorTool from '../tools/development/UUID Generator/UuidGeneratorTool';
import { uuidGeneratorFAQs } from '../tools/development/UUID Generator/uuidGeneratorFAQs';
import JwtDebuggerTool from '../tools/development/JWT Debugger/JwtDebugger';
import { jwtDebuggerFAQs } from '../tools/development/JWT Debugger/jwtDebuggerFAQs';
import JwtDebuggerAbout from '../tools/development/JWT Debugger/JwtDebuggerAbout';
import HashGenerator from '../tools/development/Hash Generator/HashGenerator';
import HashGeneratorAbout from '../tools/development/Hash Generator/HashGeneratorAbout';
import { hashGeneratorFAQs } from '../tools/development/Hash Generator/HashGeneratorFaq';
import TextDiffChecker from '../tools/development/Text Diff Checker/TextDiffChecker';
import TextDiffCheckerAbout from '../tools/development/Text Diff Checker/TextDiffCheckerAbout';
import { textDiffCheckerFAQs } from '../tools/development/Text Diff Checker/textDiffCheckerFaqs';
import ColorConverterTool from '../tools/development/Color Converter/ColorConverterTool';
import ColorConverterAbout from '../tools/development/Color Converter/ColorConverterAbout';
import { colorConverterFAQs } from '../tools/development/Color Converter/ColorConverterFAQs';
import JsonFormatter from '../tools/development/Json Formatter/JsonFormatter';
import JsonFormatterAbout from '../tools/development/Json Formatter/JsonFormatterAbout';
import { jsonFormatterFAQs } from '../tools/development/Json Formatter/JsonFormatterFaqs';
import UrlEncoder from '../tools/development/URL Encoder/UrlEncoder';
import UrlEncoderAbout from '../tools/development/URL Encoder/UrlEncoderAbout';
import { urlEncoderFAQs } from '../tools/development/URL Encoder/urlEncoderFaqs';


// Component registry mapping - starting with just PersonalLoanCalculator
const componentRegistry: Record<string, React.ComponentType> = {
  "base64-encoder-decoder": Base64Tool,
  "uuid-generator": UuidGeneratorTool,
  "jwt-debugger": JwtDebuggerTool,
  "hash-generator": HashGenerator,
  "text-diff-checker": TextDiffChecker,
  "color-converter": ColorConverterTool,
  "json-formatter": JsonFormatter,  
  "url-encoder-decoder": UrlEncoder,
};

// Function to get tool component by tool ID
export const getToolComponent = (toolId: string): React.ComponentType | null => {
  return componentRegistry[toolId] || null;
};

// Function to get About component by tool ID
export const getToolAboutComponent = (toolId: string): React.ComponentType | null => {
  const aboutComponents: Record<string, React.ComponentType> = {
    "base64-encoder-decoder": Base64EncoderAbout,
    "uuid-generator": UUIDGeneratorAbout,
    "jwt-debugger": JwtDebuggerAbout,
    "hash-generator": HashGeneratorAbout,
    "text-diff-checker": TextDiffCheckerAbout,
    "color-converter": ColorConverterAbout,
    "json-formatter": JsonFormatterAbout,
    "url-encoder-decoder": UrlEncoderAbout,
  };

  return aboutComponents[toolId] || null;
};

// Function to get FAQ data by tool ID
export const getToolFaqData = (toolId: string): Array<{ question: string; answer: string }> | null => {
  const faqData: Record<string, Array<{ question: string; answer: string }>> = {
    "base64-encoder-decoder": base64ToolFAQs,
    "uuid-generator": uuidGeneratorFAQs,
    "jwt-debugger": jwtDebuggerFAQs,
    "hash-generator": hashGeneratorFAQs,
    "text-diff-checker": textDiffCheckerFAQs,
    "color-converter": colorConverterFAQs,
    "json-formatter": jsonFormatterFAQs,
    "url-encoder-decoder": urlEncoderFAQs,
  };

  return faqData[toolId] || null;
};