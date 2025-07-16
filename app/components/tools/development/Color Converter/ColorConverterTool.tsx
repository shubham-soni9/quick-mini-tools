"use client";

import { useEffect, useState } from 'react';
import { HexColorPicker } from 'react-colorful';

export default function ColorConverterTool() {
  const [color, setColor] = useState('#3b82f6');
  const [copied, setCopied] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'picker' | 'converter' | 'palette'>('picker');
  const [history, setHistory] = useState<string[]>([]);

  // Convert hex to RGB
  const hexToRgb = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return { r, g, b };
  };

  // Convert RGB to HSL
  const rgbToHsl = (r: number, g: number, b: number) => {
    const rNormalized = r / 255;
    const gNormalized = g / 255;
    const bNormalized = b / 255;
    const max = Math.max(rNormalized, gNormalized, bNormalized), min = Math.min(rNormalized, gNormalized, bNormalized);
    const lightness = (max + min) / 2;
    let h = 0, s = 0;

    if (max !== min) {
      const d = max - min;
      s = lightness > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case rNormalized: h = (gNormalized - bNormalized) / d + (gNormalized < bNormalized ? 6 : 0); break;
        case gNormalized: h = (bNormalized - rNormalized) / d + 2; break;
        case bNormalized: h = (rNormalized - gNormalized) / d + 4; break;
      }
      h /= 6;
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(lightness * 100)
    };
  };

  // Get color values
  const getColorValues = (hex: string) => {
    const rgb = hexToRgb(hex);
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    
    return {
      hex,
      rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
      hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`
    };
  };

  // Copy to clipboard
  const copy = (text: string, format: string) => {
    navigator.clipboard.writeText(text);
    setCopied(format);
    setTimeout(() => setCopied(null), 1000);
  };

  // Generate color palette
  const generatePalette = () => {
    const { h, s, l } = rgbToHsl(hexToRgb(color).r, hexToRgb(color).g, hexToRgb(color).b);
    const palette = [];
    
    // Lightness variations
    for (let i = -2; i <= 2; i++) {
      const newL = Math.max(5, Math.min(95, l + i * 15));
      palette.push({ h, s, l: newL });
    }
    
    return palette.map(({ h, s, l }) => {
      const c = (1 - Math.abs(2 * l/100 - 1)) * s/100;
      const x = c * (1 - Math.abs((h/60) % 2 - 1));
      const m = l/100 - c/2;
      
      let r = 0, g = 0, b = 0;
      if (h < 60) { r = c; g = x; }
      else if (h < 120) { r = x; g = c; }
      else if (h < 180) { g = c; b = x; }
      else if (h < 240) { g = x; b = c; }
      else if (h < 300) { r = x; b = c; }
      else { r = c; b = x; }
      
      return `#${[
        Math.round((r + m) * 255).toString(16).padStart(2, '0'),
        Math.round((g + m) * 255).toString(16).padStart(2, '0'),
        Math.round((b + m) * 255).toString(16).padStart(2, '0')
      ].join('')}`;
    });
  };

  // Update history when color changes
  useEffect(() => {
    if (!history.includes(color)) {
      setHistory(prev => [color, ...prev.slice(0, 9)]);
    }
  }, [color, history]);

  const colorValues = getColorValues(color);
  const palette = generatePalette();

  return (
    <div className="max-w-4xl p-4 space-y-6">
      <h1 className="text-2xl font-bold">Color Converter</h1>
      
      {/* Tabs */}
      {/* Tabs */}
<div className="tabs-container mb-6">
  <div className="flex space-x-1 rounded-lg bg-gray-100 p-1 shadow-inner">
    <button
      className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
        activeTab === 'picker'
          ? 'bg-white text-blue-600 shadow-sm'
          : 'text-gray-600 hover:bg-gray-200'
      }`}
      onClick={() => setActiveTab('picker')}
    >
      Color Picker
    </button>
    <button
      className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
        activeTab === 'converter'
          ? 'bg-white text-blue-600 shadow-sm'
          : 'text-gray-600 hover:bg-gray-200'
      }`}
      onClick={() => setActiveTab('converter')}
    >
      Converter
    </button>
    <button
      className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
        activeTab === 'palette'
          ? 'bg-white text-blue-600 shadow-sm'
          : 'text-gray-600 hover:bg-gray-200'
      }`}
      onClick={() => setActiveTab('palette')}
    >
      Palette
    </button>
  </div>
</div>
      
      {/* Color Picker Tab */}
      {activeTab === 'picker' && (
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <HexColorPicker color={color} onChange={setColor} className="!w-full" />
            
            <div className="space-y-4 w-full">
              <div className="flex items-center gap-4">
                <div 
                  className="w-20 h-20 rounded-lg border-2 border-base-300"
                  style={{ backgroundColor: color }}
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-lg">{color}</span>
                    <button
                      onClick={() => copy(color, 'hex')}
                      className="btn btn-ghost btn-xs"
                    >
                      {copied === 'hex' ? '✓' : '📋'}
                    </button>
                  </div>
                  <div className="text-sm opacity-70">
                    Click on any value to copy
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div className="flex justify-between items-center p-2 bg-base-200 rounded">
                  <span>RGB:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono">{colorValues.rgb}</span>
                    <button
                      onClick={() => copy(colorValues.rgb, 'rgb')}
                      className="btn btn-ghost btn-xs"
                    >
                      {copied === 'rgb' ? '✓' : '📋'}
                    </button>
                  </div>
                </div>
                
                <div className="flex justify-between items-center p-2 bg-base-200 rounded">
                  <span>HSL:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono">{colorValues.hsl}</span>
                    <button
                      onClick={() => copy(colorValues.hsl, 'hsl')}
                      className="btn btn-ghost btn-xs"
                    >
                      {copied === 'hsl' ? '✓' : '📋'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Converter Tab */}
      {activeTab === 'converter' && (
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="space-y-4 w-full">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Hex Color</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="input input-bordered w-full"
                    placeholder="#RRGGBB"
                  />
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="w-12 h-12 rounded border"
                  />
                </div>
              </div>
              
              <div className="bg-base-200 p-4 rounded-lg space-y-2">
                <h3 className="font-medium">Color Values</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <div className="flex justify-between items-center p-2 bg-base-100 rounded">
                    <span>HEX:</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono">{color}</span>
                      <button
                        onClick={() => copy(color, 'hex')}
                        className="btn btn-ghost btn-xs"
                      >
                        {copied === 'hex' ? '✓' : '📋'}
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center p-2 bg-base-100 rounded">
                    <span>RGB:</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono">{colorValues.rgb}</span>
                      <button
                        onClick={() => copy(colorValues.rgb, 'rgb')}
                        className="btn btn-ghost btn-xs"
                      >
                        {copied === 'rgb' ? '✓' : '📋'}
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center p-2 bg-base-100 rounded">
                    <span>HSL:</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono">{colorValues.hsl}</span>
                      <button
                        onClick={() => copy(colorValues.hsl, 'hsl')}
                        className="btn btn-ghost btn-xs"
                      >
                        {copied === 'hsl' ? '✓' : '📋'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Palette Tab */}
      {activeTab === 'palette' && (
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div 
              className="w-16 h-16 rounded-lg border-2 border-base-300"
              style={{ backgroundColor: color }}
            />
            <div>
              <h3 className="font-medium">Color Palette</h3>
              <p className="text-sm opacity-70">Variations based on your selected color</p>
            </div>
          </div>
          
          <div className="grid grid-cols-5 gap-2">
            {palette.map((shade, i) => (
              <div key={i} className="text-center">
                <div 
                  className="w-full h-12 rounded border border-base-300 mb-1"
                  style={{ backgroundColor: shade }}
                  onClick={() => setColor(shade)}
                />
                <span className="text-xs font-mono">{shade}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}