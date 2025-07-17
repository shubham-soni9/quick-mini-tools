import { base64ToolFAQs } from '@/components/tools/development/Base64 Encoder/base64ToolFAQs';
import { uuidGeneratorFAQs } from '@/components/tools/development/UUID Generator/uuidGeneratorFAQs';
import { jwtDebuggerFAQs } from '@/components/tools/development/JWT Debugger/jwtDebuggerFAQs';
import { hashGeneratorFAQs } from '@/components/tools/development/Hash Generator/HashGeneratorFaq';
import { textDiffCheckerFAQs } from '@/components/tools/development/Text Diff Checker/textDiffCheckerFaqs';
import { colorConverterFAQs } from '@/components/tools/development/Color Converter/ColorConverterFAQs';
import { jsonFormatterFAQs } from '@/components/tools/development/Json Formatter/JsonFormatterFaqs';
import { urlEncoderFAQs } from '@/components/tools/development/URL Encoder/urlEncoderFaqs';

const faqRegistry: Record<string, Array<{ question: string; answer: string }>> = {
  "base64-encoder-decoder": base64ToolFAQs,
  "uuid-generator": uuidGeneratorFAQs,
  "jwt-debugger": jwtDebuggerFAQs,
  "hash-generator": hashGeneratorFAQs,
  "text-diff-checker": textDiffCheckerFAQs,
  "color-converter": colorConverterFAQs,
  "json-formatter": jsonFormatterFAQs,
  "url-encoder-decoder": urlEncoderFAQs,
};

export const getToolFaqData = (toolId: string): Array<{ question: string; answer: string }> | null => {
  return faqRegistry[toolId] || null;
};
