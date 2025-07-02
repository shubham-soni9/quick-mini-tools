"use client";

import { useState } from 'react';
import { getToolById } from "@/app/components/tools-categories";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

interface ElectronConfigurationData {
  element: string;
  atomicNumber: number;
  electronConfiguration: string;
  nobleGasNotation: string;
  valenceElectrons: number;
  energyLevels: { level: number; electrons: number }[];
  orbitalDiagram: { orbital: string; electrons: number }[];
}

export default function ElectronConfigurationCalculator() {
  const [electronData, setElectronData] = useState<ElectronConfigurationData>({
    element: '',
    atomicNumber: 0,
    electronConfiguration: '',
    nobleGasNotation: '',
    valenceElectrons: 0,
    energyLevels: [],
    orbitalDiagram: []
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);

  // Electron configuration order
  const orbitalOrder = [
    '1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p', '7s', '5f', '6d', '7p'
  ];

  // Maximum electrons per orbital
  const maxElectrons: { [key: string]: number } = {
    's': 2,
    'p': 6,
    'd': 10,
    'f': 14
  };

  // Noble gas configurations
  const nobleGases: { [key: number]: string } = {
    2: 'He',
    10: 'Ne',
    18: 'Ar',
    36: 'Kr',
    54: 'Xe',
    86: 'Rn'
  };

  // Calculate electron configuration
  const calculateElectronConfiguration = () => {
    if (electronData.atomicNumber <= 0 || electronData.atomicNumber > 118) return;

    let remainingElectrons = electronData.atomicNumber;
    const configuration: string[] = [];
    const energyLevels: { level: number; electrons: number }[] = [];
    const orbitalDiagram: { orbital: string; electrons: number }[] = [];

    // Fill orbitals in order
    for (const orbital of orbitalOrder) {
      if (remainingElectrons <= 0) break;

      const orbitalType = orbital.slice(-1);
      const maxElectronsForOrbital = maxElectrons[orbitalType];
      const electronsInOrbital = Math.min(remainingElectrons, maxElectronsForOrbital);

      if (electronsInOrbital > 0) {
        configuration.push(`${orbital}${electronsInOrbital > 1 ? electronsInOrbital : ''}`);
        orbitalDiagram.push({ orbital, electrons: electronsInOrbital });
        remainingElectrons -= electronsInOrbital;
      }
    }

    // Calculate energy levels
    const levelMap = new Map<number, number>();
    orbitalDiagram.forEach(({ orbital, electrons }) => {
      const level = parseInt(orbital[0]);
      levelMap.set(level, (levelMap.get(level) || 0) + electrons);
    });

    levelMap.forEach((electrons, level) => {
      energyLevels.push({ level, electrons });
    });

    // Find noble gas notation
    let nobleGasNotation = '';
    const nobleGasNumbers = Object.keys(nobleGases).map(Number).sort((a, b) => b - a);
    for (const nobleGasNumber of nobleGasNumbers) {
      if (electronData.atomicNumber > nobleGasNumber) {
        nobleGasNotation = `[${nobleGases[nobleGasNumber]}] ` + configuration.slice(nobleGasNumber).join(' ');
        break;
      }
    }

    // Calculate valence electrons (electrons in outermost shell)
    const valenceElectrons = energyLevels.length > 0 ? energyLevels[energyLevels.length - 1].electrons : 0;

    setElectronData(prev => ({
      ...prev,
      electronConfiguration: configuration.join(' '),
      nobleGasNotation: nobleGasNotation || configuration.join(' '),
      valenceElectrons,
      energyLevels,
      orbitalDiagram
    }));
    setIsCalculated(true);
  };

  // Clear all data
  const clearAll = () => {
    setElectronData({
      element: '',
      atomicNumber: 0,
      electronConfiguration: '',
      nobleGasNotation: '',
      valenceElectrons: 0,
      energyLevels: [],
      orbitalDiagram: []
    });
    setIsCalculated(false);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const content = `Element: ${electronData.element}
Atomic Number: ${electronData.atomicNumber}
Electron Configuration: ${electronData.electronConfiguration}
Noble Gas Notation: ${electronData.nobleGasNotation}
Valence Electrons: ${electronData.valenceElectrons}`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  // Chart data for energy levels
  const energyLevelData = electronData.energyLevels.map((level, index) => ({
    level: `n=${level.level}`,
    electrons: level.electrons,
    color: `hsl(${index * 60}, 70%, 60%)`
  }));

  // Chart data for orbital types
  const orbitalTypeData = [
    { type: 's', electrons: electronData.orbitalDiagram.filter(o => o.orbital.includes('s')).reduce((sum, o) => sum + o.electrons, 0) },
    { type: 'p', electrons: electronData.orbitalDiagram.filter(o => o.orbital.includes('p')).reduce((sum, o) => sum + o.electrons, 0) },
    { type: 'd', electrons: electronData.orbitalDiagram.filter(o => o.orbital.includes('d')).reduce((sum, o) => sum + o.electrons, 0) },
    { type: 'f', electrons: electronData.orbitalDiagram.filter(o => o.orbital.includes('f')).reduce((sum, o) => sum + o.electrons, 0) }
  ];

  const tool = getToolById("electron-configuration-calculator");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-base-content">{tool?.name}</h1>
        <p className="text-base-content/60 max-w-2xl mx-auto">
          {tool?.description}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Section - Left Side */}
        <div className="lg:col-span-2">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body space-y-4">
              <h3 className="card-title text-base">Element Information</h3>
              
              {/* Element Name */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Element Name</span>
                  <span className="label-text-alt text-base-content/60">Optional</span>
                </label>
                <input
                  type="text"
                  value={electronData.element}
                  onChange={(e) => setElectronData({ ...electronData, element: e.target.value })}
                  placeholder="e.g., Carbon, Hydrogen, Oxygen"
                  className="input input-bordered w-full"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Name of the chemical element
                  </span>
                </div>
              </div>

              {/* Atomic Number */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Atomic Number (Z)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={electronData.atomicNumber || ''}
                  onChange={(e) => setElectronData({ ...electronData, atomicNumber: Number(e.target.value) })}
                  placeholder="Enter atomic number"
                  className="input input-bordered w-full"
                  min="1"
                  max="118"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Number of protons (and electrons in neutral atom)
                  </span>
                </div>
              </div>

              {/* Common Examples */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Common Examples:</h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    { name: 'Hydrogen', number: 1 },
                    { name: 'Carbon', number: 6 },
                    { name: 'Oxygen', number: 8 },
                    { name: 'Sodium', number: 11 },
                    { name: 'Iron', number: 26 },
                    { name: 'Copper', number: 29 }
                  ].map((example) => (
                    <button
                      key={example.number}
                      onClick={() => setElectronData({ ...electronData, element: example.name, atomicNumber: example.number })}
                      className="btn btn-outline btn-xs"
                    >
                      {example.name} ({example.number})
                    </button>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex justify-end gap-2">
                <button
                  onClick={copyToClipboard}
                  disabled={!isCalculated}
                  className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span>{copied ? 'Copied!' : 'Copy Results'}</span>
                </button>
                <button
                  onClick={clearAll}
                  className="btn btn-outline btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  <span className="hidden sm:inline">Clear</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <button
                onClick={calculateElectronConfiguration}
                className="btn btn-primary w-full btn-lg"
                disabled={electronData.atomicNumber <= 0 || electronData.atomicNumber > 118}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Calculate Configuration
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter atomic number and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Electron Configuration Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Electron Configuration</h3>
                <div className="space-y-3">
                  {electronData.element && (
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Element:</span>
                      <span className="font-bold text-lg text-primary">{electronData.element}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Atomic Number:</span>
                    <span className="font-semibold">{electronData.atomicNumber}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Valence Electrons:</span>
                    <span className="font-semibold text-warning">{electronData.valenceElectrons}</span>
                  </div>
                  <div className="divider"></div>
                  <div className="space-y-2">
                    <div className="text-sm">
                      <span className="font-medium">Full Configuration:</span>
                      <div className="font-mono text-xs mt-1 p-2 bg-base-200 rounded">
                        {electronData.electronConfiguration}
                      </div>
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Noble Gas Notation:</span>
                      <div className="font-mono text-xs mt-1 p-2 bg-base-200 rounded">
                        {electronData.nobleGasNotation}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Orbital Diagram Table */}
      {isCalculated && electronData.orbitalDiagram.length > 0 && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Orbital Diagram</h3>
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full">
                <thead>
                  <tr>
                    <th>Orbital</th>
                    <th>Electrons</th>
                    <th>Diagram</th>
                  </tr>
                </thead>
                <tbody>
                  {electronData.orbitalDiagram.map((orbital, index) => (
                    <tr key={index}>
                      <td className="font-mono">{orbital.orbital}</td>
                      <td className="font-mono">{orbital.electrons}</td>
                      <td className="font-mono">
                        {orbital.orbital.includes('s') && '↑↓'.slice(0, orbital.electrons)}
                        {orbital.orbital.includes('p') && '↑↓ ↑↓ ↑↓'.slice(0, orbital.electrons * 2 - 1)}
                        {orbital.orbital.includes('d') && '↑↓ ↑↓ ↑↓ ↑↓ ↑↓'.slice(0, orbital.electrons * 2 - 1)}
                        {orbital.orbital.includes('f') && '↑↓ ↑↓ ↑↓ ↑↓ ↑↓ ↑↓ ↑↓'.slice(0, orbital.electrons * 2 - 1)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Charts Section */}
      {isCalculated && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Energy Levels Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Electrons per Energy Level</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={energyLevelData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="level" />
                    <YAxis />
                    <Tooltip formatter={(value) => [value, 'Electrons']} />
                    <Bar dataKey="electrons" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Orbital Types Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Electrons by Orbital Type</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={orbitalTypeData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ type, electrons }) => `${type}: ${electrons}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="electrons"
                    >
                      {orbitalTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={`hsl(${index * 90}, 70%, 60%)`} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [value, 'Electrons']} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* About Electron Configuration Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">
            About Electron Configuration
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Electron configuration describes the distribution of electrons in an atom's orbitals. It follows the 
              Aufbau principle, Pauli exclusion principle, and Hund's rule. The configuration determines an element's 
              chemical properties and position in the periodic table.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Key Principles:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>Aufbau:</strong> Fill lowest energy orbitals first</li>
                  <li>• <strong>Pauli:</strong> Max 2 electrons per orbital</li>
                  <li>• <strong>Hund's:</strong> Fill orbitals singly before pairing</li>
                  <li>• <strong>Valence:</strong> Outermost shell electrons</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Orbital Types:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• <strong>s orbitals:</strong> 2 electrons max</li>
                  <li>• <strong>p orbitals:</strong> 6 electrons max</li>
                  <li>• <strong>d orbitals:</strong> 10 electrons max</li>
                  <li>• <strong>f orbitals:</strong> 14 electrons max</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 