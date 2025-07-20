"use client";

import { useState } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

interface InertiaData {
  sectionType: 'solid' | 'hollow';
  outerRadius: number;
  innerRadius: number;
  polarMomentOfInertia: number;
  area: number;
  radiusOfGyration: number;
}

interface ComparisonData {
  name: string;
  value: number;
  color: string;
}

export default function PolarMomentOfInertiaCalculator() {
  const [inertiaData, setInertiaData] = useState<InertiaData>({
    sectionType: 'solid',
    outerRadius: 50,
    innerRadius: 25,
    polarMomentOfInertia: 0,
    area: 0,
    radiusOfGyration: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeChart, setActiveChart] = useState<'comparison' | 'radius' | 'area'>('comparison');

  // Calculate polar moment of inertia for solid circular section: J = (π × D⁴) / 32
  const calculateSolidPolarMoment = (radius: number): number => {
    const diameter = radius * 2;
    const moment = (Math.PI * Math.pow(diameter, 4)) / 32;
    return Math.round(moment * 100) / 100;
  };

  // Calculate polar moment of inertia for hollow circular section: J = (π × (D⁴ - d⁴)) / 32
  const calculateHollowPolarMoment = (outerRadius: number, innerRadius: number): number => {
    const outerDiameter = outerRadius * 2;
    const innerDiameter = innerRadius * 2;
    const moment = (Math.PI * (Math.pow(outerDiameter, 4) - Math.pow(innerDiameter, 4))) / 32;
    return Math.round(moment * 100) / 100;
  };

  // Calculate area of circular section
  const calculateArea = (outerRadius: number, innerRadius: number): number => {
    if (inertiaData.sectionType === 'solid') {
      return Math.round(Math.PI * Math.pow(outerRadius, 2) * 100) / 100;
    } else {
      return Math.round(Math.PI * (Math.pow(outerRadius, 2) - Math.pow(innerRadius, 2)) * 100) / 100;
    }
  };

  // Calculate radius of gyration: r = √(J/A)
  const calculateRadiusOfGyration = (polarMoment: number, area: number): number => {
    if (area <= 0) return 0;
    const radius = Math.sqrt(polarMoment / area);
    return Math.round(radius * 100) / 100;
  };

  // Calculate polar moment of inertia
  const calculateInertia = () => {
    const { sectionType, outerRadius, innerRadius } = inertiaData;
    
    if (outerRadius <= 0 || (sectionType === 'hollow' && innerRadius <= 0) || 
        (sectionType === 'hollow' && innerRadius >= outerRadius)) {
      return;
    }

    let polarMoment: number;
    
    if (sectionType === 'solid') {
      polarMoment = calculateSolidPolarMoment(outerRadius);
    } else {
      polarMoment = calculateHollowPolarMoment(outerRadius, innerRadius);
    }

    const area = calculateArea(outerRadius, innerRadius);
    const radiusOfGyration = calculateRadiusOfGyration(polarMoment, area);

    setInertiaData(prev => ({
      ...prev,
      polarMomentOfInertia: polarMoment,
      area: area,
      radiusOfGyration: radiusOfGyration
    }));

    setIsCalculated(true);
  };

  // Copy results to clipboard
  const copyToClipboard = () => {
    const content = `Polar Moment of Inertia Results:
Section Type: ${inertiaData.sectionType === 'solid' ? 'Solid Circular' : 'Hollow Circular'}
Outer Radius: ${inertiaData.outerRadius} mm
${inertiaData.sectionType === 'hollow' ? `Inner Radius: ${inertiaData.innerRadius} mm` : ''}
Polar Moment of Inertia: ${inertiaData.polarMomentOfInertia} mm⁴
Cross-sectional Area: ${inertiaData.area} mm²
Radius of Gyration: ${inertiaData.radiusOfGyration} mm`;
    
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Clear all
  const clearAll = () => {
    setInertiaData({
      sectionType: 'solid',
      outerRadius: 0,
      innerRadius: 0,
      polarMomentOfInertia: 0,
      area: 0,
      radiusOfGyration: 0
    });
    setIsCalculated(false);
  };

  // Generate comparison data for different section types
  const generateComparisonData = (): ComparisonData[] => {
    const solidMoment = calculateSolidPolarMoment(inertiaData.outerRadius);
    const hollowMoment = calculateHollowPolarMoment(inertiaData.outerRadius, inertiaData.innerRadius);
    
    return [
      { name: 'Solid Circular', value: solidMoment, color: '#0088FE' },
      { name: 'Hollow Circular', value: hollowMoment, color: '#FF8042' }
    ];
  };

  // Generate radius comparison data
  const generateRadiusData = () => {
    const data = [];
    for (let r = 10; r <= 100; r += 10) {
      const solidMoment = calculateSolidPolarMoment(r);
      const hollowMoment = calculateHollowPolarMoment(r, r * 0.5);
      data.push({
        radius: r,
        solid: solidMoment,
        hollow: hollowMoment
      });
    }
    return data;
  };

  // Generate area comparison data
  const generateAreaData = () => {
    const data = [];
    for (let r = 10; r <= 100; r += 10) {
      const solidArea = Math.PI * Math.pow(r, 2);
      const hollowArea = Math.PI * (Math.pow(r, 2) - Math.pow(r * 0.5, 2));
      data.push({
        radius: r,
        solid: Math.round(solidArea),
        hollow: Math.round(hollowArea)
      });
    }
    return data;
  };

  // Custom tooltip for comparison chart
  const ComparisonTooltip = ({ 
    active, 
    payload 
  }: {
    active?: boolean;
    payload?: Array<{value: number; name: string}>;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">{payload[0].name}</p>
          <p className="text-sm">
            Polar Moment of Inertia: <span className="font-medium">{payload[0].value.toLocaleString()} mm⁴</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for radius chart
  const RadiusTooltip = ({ 
    active, 
    payload, 
    label 
  }: {
    active?: boolean;
    payload?: Array<{value: number}>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Radius: {label} mm</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Solid: <span className="font-medium">{payload[0].value.toLocaleString()} mm⁴</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-orange-500 mr-1"></span>
            Hollow: <span className="font-medium">{payload[1].value.toLocaleString()} mm⁴</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for area chart
  const AreaTooltip = ({ 
    active, 
    payload, 
    label 
  }: {
    active?: boolean;
    payload?: Array<{value: number}>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-200">
          <p className="font-semibold">Radius: {label} mm</p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-blue-500 mr-1"></span>
            Solid: <span className="font-medium">{payload[0].value.toLocaleString()} mm²</span>
          </p>
          <p className="text-sm">
            <span className="inline-block w-3 h-3 bg-orange-500 mr-1"></span>
            Hollow: <span className="font-medium">{payload[1].value.toLocaleString()} mm²</span>
          </p>
        </div>
      );
    }
    return null;
  };



  return (
    <div className="space-y-3">
      {/* Main Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section - Left Side */}
        <div className="card bg-base-100 h-fit">
          <div className="card-body space-y-4">
            {/* Section Type */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Section Type</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <select
                value={inertiaData.sectionType}
                onChange={(e) => setInertiaData({ ...inertiaData, sectionType: e.target.value as 'solid' | 'hollow' })}
                className="select select-bordered w-full"
              >
                <option value="solid">Solid Circular Section</option>
                <option value="hollow">Hollow Circular Section</option>
              </select>
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Choose between solid or hollow circular cross-section
                </span>
              </div>
            </div>

            {/* Outer Radius */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Outer Radius (mm)</span>
                <span className="label-text-alt text-base-content/60">Required</span>
              </label>
              <input
                type="number"
                value={inertiaData.outerRadius}
                onChange={(e) => setInertiaData({ ...inertiaData, outerRadius: Number(e.target.value) })}
                placeholder="Enter outer radius"
                className="input input-bordered w-full"
                min="0"
                step="0.1"
              />
              <div className="mt-2 text-sm text-base-content/50">
                <span className="block sm:inline">
                  Outer radius of the circular section
                </span>
              </div>
            </div>

            {/* Inner Radius - Only for hollow sections */}
            {inertiaData.sectionType === 'hollow' && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-base-content">Inner Radius (mm)</span>
                  <span className="label-text-alt text-base-content/60">Required</span>
                </label>
                <input
                  type="number"
                  value={inertiaData.innerRadius}
                  onChange={(e) => setInertiaData({ ...inertiaData, innerRadius: Number(e.target.value) })}
                  placeholder="Enter inner radius"
                  className="input input-bordered w-full"
                  min="0"
                  max={inertiaData.outerRadius - 0.1}
                  step="0.1"
                />
                <div className="mt-2 text-sm text-base-content/50">
                  <span className="block sm:inline">
                    Inner radius of the hollow section (must be less than outer radius)
                  </span>
                </div>
              </div>
            )}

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

        {/* Results Section - Right Side */}
        <div className="space-y-3">
          {/* Calculate Button */}
          <div className="card bg-base-100">
            <div className="card-body">
              <button
                onClick={calculateInertia}
                className="btn btn-primary w-full btn-lg"
                disabled={inertiaData.outerRadius <= 0 || 
                         (inertiaData.sectionType === 'hollow' && (inertiaData.innerRadius <= 0 || inertiaData.innerRadius >= inertiaData.outerRadius))}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Calculate Polar Moment of Inertia
              </button>
              {!isCalculated && (
                <p className="text-sm text-base-content/60 text-center mt-2">
                  Enter section parameters and click Calculate to see results
                </p>
              )}
            </div>
          </div>

          {/* Results Summary - Only show when calculated */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Polar Moment of Inertia Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Polar Moment of Inertia:</span>
                    <span className="font-bold text-lg text-primary">{inertiaData.polarMomentOfInertia.toLocaleString()} mm⁴</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Cross-sectional Area:</span>
                    <span className="font-semibold">{inertiaData.area.toLocaleString()} mm²</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Radius of Gyration:</span>
                    <span className="font-semibold text-warning">{inertiaData.radiusOfGyration} mm</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Section Type:</span>
                    <span className="font-semibold">
                      {inertiaData.sectionType === 'solid' ? 'Solid Circular' : 'Hollow Circular'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Outer Radius:</span>
                    <span className="font-semibold">{inertiaData.outerRadius} mm</span>
                  </div>
                  {inertiaData.sectionType === 'hollow' && (
                    <div className="flex justify-between items-center">
                      <span className="text-base-content/70">Inner Radius:</span>
                      <span className="font-semibold">{inertiaData.innerRadius} mm</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Physics Formulas */}
          {isCalculated && (
            <div className="card bg-base-100 shadow-xs">
              <div className="card-body">
                <h3 className="card-title text-base">Physics Formulas</h3>
                <div className="space-y-3 text-sm">
                  <div className="bg-base-200 p-3 rounded-lg">
                    <p className="font-semibold mb-2">Solid Circular Section:</p>
                    <p className="font-mono">J = (π × D⁴) / 32</p>
                    <p className="text-base-content/60 mt-1">
                      Where D is the diameter of the circular section
                    </p>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg">
                    <p className="font-semibold mb-2">Hollow Circular Section:</p>
                    <p className="font-mono">J = (π × (D⁴ - d⁴)) / 32</p>
                    <p className="text-base-content/60 mt-1">
                      Where D is outer diameter and d is inner diameter
                    </p>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg">
                    <p className="font-semibold mb-2">Radius of Gyration:</p>
                    <p className="font-mono">r = √(J/A)</p>
                    <p className="text-base-content/60 mt-1">
                      Where J is polar moment of inertia and A is cross-sectional area
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Charts Section - Only show when calculated */}
      {isCalculated && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="card-title text-base">Visual Analysis</h3>
              <div className="flex gap-1">
                <button
                  onClick={() => setActiveChart('comparison')}
                  className={`btn btn-xs ${activeChart === 'comparison' ? 'btn-primary' : 'btn-ghost'}`}
                >
                  Comparison
                </button>
                <button
                  onClick={() => setActiveChart('radius')}
                  className={`btn btn-xs ${activeChart === 'radius' ? 'btn-primary' : 'btn-ghost'}`}
                >
                  Radius Effect
                </button>
                <button
                  onClick={() => setActiveChart('area')}
                  className={`btn btn-xs ${activeChart === 'area' ? 'btn-primary' : 'btn-ghost'}`}
                >
                  Area Effect
                </button>
              </div>
            </div>
            
            <div className="h-64">
              {activeChart === 'comparison' && (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={generateComparisonData()}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                    >
                      {generateComparisonData().map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip content={<ComparisonTooltip />} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              )}
              
              {activeChart === 'radius' && (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={generateRadiusData()}
                    margin={{
                      top: 10,
                      right: 30,
                      left: 0,
                      bottom: 0,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="radius" name="Radius (mm)" />
                    <YAxis name="Polar Moment (mm⁴)" />
                    <Tooltip content={<RadiusTooltip />} />
                    <Line type="monotone" dataKey="solid" stroke="#0088FE" strokeWidth={2} dot={false} name="Solid" />
                    <Line type="monotone" dataKey="hollow" stroke="#FF8042" strokeWidth={2} dot={false} name="Hollow" />
                    <Legend />
                  </LineChart>
                </ResponsiveContainer>
              )}
              
              {activeChart === 'area' && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={generateAreaData()}
                    margin={{
                      top: 10,
                      right: 30,
                      left: 0,
                      bottom: 0,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="radius" name="Radius (mm)" />
                    <YAxis name="Area (mm²)" />
                    <Tooltip content={<AreaTooltip />} />
                    <Legend />
                    <Bar dataKey="solid" fill="#0088FE" name="Solid" />
                    <Bar dataKey="hollow" fill="#FF8042" name="Hollow" />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Physics Explanation */}
      {isCalculated && (
        <div className="card bg-base-100 shadow-xs">
          <div className="card-body">
            <h3 className="card-title text-base">Physics Explanation</h3>
            <div className="space-y-3 text-sm">
              <p className="text-base-content/80">
                <strong>Polar Moment of Inertia</strong> is a measure of an object's resistance to torsional deformation. It quantifies how difficult it is to twist a structural element about its longitudinal axis.
              </p>
              <p className="text-base-content/80">
                <strong>Key Concepts:</strong>
              </p>
              <ul className="list-disc list-inside space-y-1 text-base-content/70">
                <li>Higher polar moment of inertia means greater resistance to twisting</li>
                <li>For circular sections, it depends on the fourth power of the radius</li>
                <li>Hollow sections are more efficient in terms of material usage</li>
                <li>Radius of gyration relates polar moment of inertia to cross-sectional area</li>
                <li>Used in design of shafts, beams, and structural elements</li>
              </ul>
              <p className="text-base-content/80">
                <strong>Applications:</strong> Shaft design, structural engineering, mechanical design, and analysis of torsional loading in circular members.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}