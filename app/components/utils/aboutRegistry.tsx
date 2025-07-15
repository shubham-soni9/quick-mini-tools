import React from 'react';
import Base64EncoderAbout from '../tools/development/Base64 Encoder/Base64EncoderAbout';
import UUIDGeneratorAbout from '../tools/development/UUID Generator/UUIDGeneratorAbout';
import JwtDebuggerAbout from '../tools/development/JWT Debugger/JwtDebuggerAbout';
import HashGeneratorAbout from '../tools/development/Hash Generator/HashGeneratorAbout';
import TextDiffCheckerAbout from '../tools/development/Text Diff Checker/TextDiffCheckerAbout';
import ColorConverterAbout from '../tools/development/Color Converter/ColorConverterAbout';
import JsonFormatterAbout from '../tools/development/Json Formatter/JsonFormatterAbout';
import UrlEncoderAbout from '../tools/development/URL Encoder/UrlEncoderAbout';

const aboutRegistry: Record<string, React.ComponentType> = {
  "base64-encoder-decoder": Base64EncoderAbout,
  "uuid-generator": UUIDGeneratorAbout,
  "jwt-debugger": JwtDebuggerAbout,
  "hash-generator": HashGeneratorAbout,
  "text-diff-checker": TextDiffCheckerAbout,
  "color-converter": ColorConverterAbout,
  "json-formatter": JsonFormatterAbout,
  "url-encoder-decoder": UrlEncoderAbout,
};

export const getToolAboutComponent = (toolId: string): React.ComponentType | null => {
  return aboutRegistry[toolId] || null;
};
