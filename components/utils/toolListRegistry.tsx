import React from 'react';
import Base64Tool from '@/components/tools/development/Base64 Encoder/Base64Tool';
import UuidGeneratorTool from '@/components/tools/development/UUID Generator/UuidGeneratorTool';
import JwtDebuggerTool from '@/components/tools/development/JWT Debugger/JwtDebugger';
import HashGenerator from '@/components/tools/development/Hash Generator/HashGenerator';
import TextDiffChecker from '@/components/tools/development/Text Diff Checker/TextDiffChecker';
import ColorConverterTool from '@/components/tools/development/Color Converter/ColorConverterTool';
import JsonFormatter from '@/components/tools/development/Json Formatter/JsonFormatter';
import UrlEncoder from '@/components/tools/development/URL Encoder/UrlEncoder';

const toolListRegistry: Record<string, React.ComponentType> = {
  "base64-encoder-decoder": Base64Tool,
  "uuid-generator": UuidGeneratorTool,
  "jwt-debugger": JwtDebuggerTool,
  "hash-generator": HashGenerator,
  "text-diff-checker": TextDiffChecker,
  "color-converter": ColorConverterTool,
  "json-formatter": JsonFormatter,
  "url-encoder-decoder": UrlEncoder,
};

export const getToolComponent = (toolId: string): React.ComponentType | null => {
  return toolListRegistry[toolId] || null;
};
