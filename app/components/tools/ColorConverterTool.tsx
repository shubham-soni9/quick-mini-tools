"use client";

import { useState, useEffect } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../constants';

interface Color {
  hex: string;
  rgb: { r: number; g: number; b: number };
  hsl: { h: number; s: number; l: number };
  hsv: { h: number; s: number; v: number };
  cmyk: { c: number; m: number; y: number; k: number };
}

export default function ColorConverterTool() {
  const [inputColor, setInputColor] = useState('#3b82f6');
  const [inputFormat, setInputFormat] = useState<'hex' | 'rgb' | 'hsl' | 'hsv' | 'cmyk'>('hex');
  const [color, setColor] = useState<Color>({
    hex: '#3b82f6',
    rgb: { r: 59, g: 130, b: 246 },
    hsl: { h: 217, s: 91, l: 60 },
    hsv: { h: 217, s: 76, v: 96 },
    cmyk: { c: 76, m: 47, y: 0, k: 4 }
  });
  const [copied, setCopied] = useState<null | 'hex' | 'rgb' | 'hsl' | 'hsv' | 'cmyk'>(null);

  const sampleColors = {
    'blue': '#3b82f6', 'red': '#ef4444', 'green': '#10b981',
    'yellow': '#f59e0b', 'purple': '#8b5cf6', 'pink': '#ec4899',
    'orange': '#f97316', 'gray': '#6b7280', 'black': '#000000', 'white': '#ffffff'
  };

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 0, g: 0, b: 0 };
  };

  const rgbToHex = (r: number, g: number, b: number) => {
    return '#' + [r, g, b].map(x => {
      const hex = x.toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    }).join('');
  };

  const rgbToHsl = (r: number, g: number, b: number) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0; let s = 0;
    const l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100)
    };
  };

  const hslToRgb = (h: number, s: number, l: number) => {
    h /= 360; s /= 100; l /= 100;
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1; if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };

    let r, g, b;
    if (s === 0) {
      r = g = b = l;
    } else {
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      r = hue2rgb(p, q, h + 1/3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1/3);
    }

    return {
      r: Math.round(r * 255),
      g: Math.round(g * 255),
      b: Math.round(b * 255)
    };
  };

  const rgbToHsv = (r: number, g: number, b: number) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const d = max - min;
    let h = 0;
    const s = max === 0 ? 0 : d / max;
    const v = max;

    if (max !== min) {
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      v: Math.round(v * 100)
    };
  };

  const hsvToRgb = (h: number, s: number, v: number) => {
    h /= 360; s /= 100; v /= 100;
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1; if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };

    let r, g, b;
    if (s === 0) {
      r = g = b = v;
    } else {
      const i = Math.floor(h * 6);
      const f = h * 6 - i;
      const p = v * (1 - s);
      const q = v * (1 - f * s);
      const t = v * (1 - (1 - f) * s);

      switch (i % 6) {
        case 0: r = v; g = t; b = p; break;
        case 1: r = q; g = v; b = p; break;
        case 2: r = p; g = v; b = t; break;
        case 3: r = p; g = q; b = v; break;
        case 4: r = t; g = p; b = v; break;
        case 5: r = v; g = p; b = q; break;
      }
    }

    return {
      r: Math.round(r * 255),
      g: Math.round(g * 255),
      b: Math.round(b * 255)
    };
  };

  const rgbToCmyk = (r: number, g: number, b: number) => {
    r /= 255; g /= 255; b /= 255;
    const k = 1 - Math.max(r, g, b);
    const c = (1 - r - k) / (1 - k);
    const m = (1 - g - k) / (1 - k);
    const y = (1 - b - k) / (1 - k);

    return {
      c: Math.round(c * 100) || 0,
      m: Math.round(m * 100) || 0,
      y: Math.round(y * 100) || 0,
      k: Math.round(k * 100) || 0
    };
  };

  const cmykToRgb = (c: number, m: number, y: number, k: number) => {
    c /= 100; m /= 100; y /= 100; k /= 100;
    const r = 255 * (1 - c) * (1 - k);
    const g = 255 * (1 - m) * (1 - k);
    const b = 255 * (1 - y) * (1 - k);

    return {
      r: Math.round(r),
      g: Math.round(g),
      b: Math.round(b)
    };
  };

  const updateColorFromInput = (value: string, format: string) => {
    try {
      let rgb: { r: number; g: number; b: number };

      switch (format) {
        case 'hex':
          if (!/^#[0-9A-F]{6}$/i.test(value)) return;
          rgb = hexToRgb(value);
          break;
        case 'rgb':
          const rgbMatch = value.match(/^(\d{1,3}),\s*(\d{1,3}),\s*(\d{1,3})$/);
          if (!rgbMatch) return;
          rgb = {
            r: parseInt(rgbMatch[1]),
            g: parseInt(rgbMatch[2]),
            b: parseInt(rgbMatch[3])
          };
          break;
        case 'hsl':
          const hslMatch = value.match(/^(\d{1,3}),\s*(\d{1,3})%,\s*(\d{1,3})%$/);
          if (!hslMatch) return;
          const hsl = {
            h: parseInt(hslMatch[1]),
            s: parseInt(hslMatch[2]),
            l: parseInt(hslMatch[3])
          };
          rgb = hslToRgb(hsl.h, hsl.s, hsl.l);
          break;
        case 'hsv':
          const hsvMatch = value.match(/^(\d{1,3}),\s*(\d{1,3})%,\s*(\d{1,3})%$/);
          if (!hsvMatch) return;
          const hsv = {
            h: parseInt(hsvMatch[1]),
            s: parseInt(hsvMatch[2]),
            v: parseInt(hsvMatch[3])
          };
          rgb = hsvToRgb(hsv.h, hsv.s, hsv.v);
          break;
        case 'cmyk':
          const cmykMatch = value.match(/^(\d{1,3})%,\s*(\d{1,3})%,\s*(\d{1,3})%,\s*(\d{1,3})%$/);
          if (!cmykMatch) return;
          const cmyk = {
            c: parseInt(cmykMatch[1]),
            m: parseInt(cmykMatch[2]),
            y: parseInt(cmykMatch[3]),
            k: parseInt(cmykMatch[4])
          };
          rgb = cmykToRgb(cmyk.c, cmyk.m, cmyk.y, cmyk.k);
          break;
        default:
          return;
      }

      const hex = rgbToHex(rgb.r, rgb.g, rgb.b);
      const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
      const hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
      const cmyk = rgbToCmyk(rgb.r, rgb.g, rgb.b);

      setColor({ hex, rgb, hsl, hsv, cmyk });
      setInputColor(value);
    } catch (error) {
      // Invalid input, ignore
    }
  };

  const handleInputChange = (value: string) => {
    setInputColor(value);
    updateColorFromInput(value, inputFormat);
  };

  const handleFormatChange = (format: string) => {
    setInputFormat(format as any);
    let value = '';
    
    switch (format) {
      case 'hex': value = color.hex; break;
      case 'rgb': value = `${color.rgb.r}, ${color.rgb.g}, ${color.rgb.b}`; break;
      case 'hsl': value = `${color.hsl.h}, ${color.hsl.s}%, ${color.hsl.l}%`; break;
      case 'hsv': value = `${color.hsv.h}, ${color.hsv.s}%, ${color.hsv.v}%`; break;
      case 'cmyk': value = `${color.cmyk.c}%, ${color.cmyk.m}%, ${color.cmyk.y}%, ${color.cmyk.k}%`; break;
    }
    
    setInputColor(value);
  };

  const copyToClipboard = (text: string, type: 'hex' | 'rgb' | 'hsl' | 'hsv' | 'cmyk') => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1000);
  };

  const loadSampleColor = (colorKey: keyof typeof sampleColors) => {
    const hexColor = sampleColors[colorKey];
    setInputColor(hexColor);
    updateColorFromInput(hexColor, 'hex');
  };

  const clearAll = () => {
    setInputColor('#3b82f6');
    setInputFormat('hex');
    setColor({
      hex: '#3b82f6',
      rgb: { r: 59, g: 130, b: 246 },
      hsl: { h: 217, s: 91, l: 60 },
      hsv: { h: 217, s: 76, v: 96 },
      cmyk: { c: 76, m: 47, y: 0, k: 4 }
    });
  };

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="card-title text-sm md:text-xl font-bold text-base-content">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
                  </svg>
                  Color Converter
                </h2>
                <p className="text-sm text-base-content/70 mt-1">Convert colors between different formats</p>
              </div>
              <button onClick={clearAll} className="btn btn-outline btn-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>

            <div className="flex items-center gap-4">
              <div 
                className="w-16 h-16 rounded-lg border-2 border-base-300 shadow-sm"
                style={{ backgroundColor: color.hex }}
              ></div>
              <div className="flex-1">
                <div className="text-lg font-mono font-bold">{color.hex}</div>
                <div className="text-sm text-base-content/60">
                  RGB({color.rgb.r}, {color.rgb.g}, {color.rgb.b})
                </div>
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Sample Colors</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {Object.entries(sampleColors).map(([name, hex]) => (
                  <button
                    key={name}
                    onClick={() => loadSampleColor(name as keyof typeof sampleColors)}
                    className="w-8 h-8 rounded border-2 border-base-300 hover:border-primary transition-colors"
                    style={{ backgroundColor: hex }}
                    title={name.charAt(0).toUpperCase() + name.slice(1)}
                  ></button>
                ))}
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Input Format</span>
              </label>
              <select
                value={inputFormat}
                onChange={(e) => handleFormatChange(e.target.value)}
                className="select select-bordered select-sm w-full"
              >
                <option value="hex">HEX (#RRGGBB)</option>
                <option value="rgb">RGB (R, G, B)</option>
                <option value="hsl">HSL (H, S%, L%)</option>
                <option value="hsv">HSV (H, S%, V%)</option>
                <option value="cmyk">CMYK (C%, M%, Y%, K%)</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Color Input</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputColor}
                  onChange={(e) => handleInputChange(e.target.value)}
                  placeholder={
                    inputFormat === 'hex' ? '#3b82f6' :
                    inputFormat === 'rgb' ? '59, 130, 246' :
                    inputFormat === 'hsl' ? '217, 91%, 60%' :
                    inputFormat === 'hsv' ? '217, 76%, 96%' :
                    '76%, 47%, 0%, 4%'
                  }
                  className="input input-bordered input-sm flex-1 font-mono"
                />
                {inputFormat === 'hex' && (
                  <input
                    type="color"
                    value={color.hex}
                    onChange={(e) => handleInputChange(e.target.value)}
                    className="w-12 h-10 rounded border border-base-300 cursor-pointer"
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Color Formats</h3>
              <div className="space-y-3">
                {[
                  { key: 'hex', label: 'HEX', value: color.hex },
                  { key: 'rgb', label: 'RGB', value: `${color.rgb.r}, ${color.rgb.g}, ${color.rgb.b}` },
                  { key: 'hsl', label: 'HSL', value: `${color.hsl.h}°, ${color.hsl.s}%, ${color.hsl.l}%` },
                  { key: 'hsv', label: 'HSV', value: `${color.hsv.h}°, ${color.hsv.s}%, ${color.hsv.v}%` },
                  { key: 'cmyk', label: 'CMYK', value: `${color.cmyk.c}%, ${color.cmyk.m}%, ${color.cmyk.y}%, ${color.cmyk.k}%` }
                ].map(({ key, label, value }) => (
                  <div key={key} className="flex items-center justify-between p-3 bg-base-200/50 rounded-lg">
                    <div>
                      <div className="font-medium text-sm">{label}</div>
                      <div className="font-mono text-sm">{value}</div>
                    </div>
                    <button
                      onClick={() => copyToClipboard(value, key as any)}
                      className="btn btn-ghost btn-sm"
                    >
                      {copied === key ? (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Copied!
                        </>
                      ) : (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Color Information</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="stat bg-info/10 rounded-lg">
                  <div className="stat-title text-info">Hue</div>
                  <div className="stat-value text-info text-lg">{color.hsl.h}°</div>
                </div>
                <div className="stat bg-success/10 rounded-lg">
                  <div className="stat-title text-success">Saturation</div>
                  <div className="stat-value text-success text-lg">{color.hsl.s}%</div>
                </div>
                <div className="stat bg-warning/10 rounded-lg">
                  <div className="stat-title text-warning">Lightness</div>
                  <div className="stat-value text-warning text-lg">{color.hsl.l}%</div>
                </div>
                <div className="stat bg-primary/10 rounded-lg">
                  <div className="stat-title text-primary">Brightness</div>
                  <div className="stat-value text-primary text-lg">{color.hsv.v}%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Color Converter</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              A color converter tool that transforms colors between different formats including HEX, RGB, HSL, HSV, and CMYK. 
              This tool is essential for web developers, designers, and anyone working with digital colors.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">HEX</kbd>
                <span>Hexadecimal color codes (#RRGGBB)</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">RGB</kbd>
                <span>Red, Green, Blue values (0-255)</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">HSL</kbd>
                <span>Hue, Saturation, Lightness</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="kbd kbd-sm">CMYK</kbd>
                <span>Cyan, Magenta, Yellow, Key (Black)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ToolFAQ faqs={getToolById('color-converter-hex-rgb-hsl-online')?.faqs || []} />
    </div>
  );
} 