"use client";

import { useState, useEffect } from 'react';
import ToolFAQ from './ToolFAQ';
import { getToolById } from '../tools-categories';

interface PropertyTaxDetails {
  homeValue: number;
  assessmentRatio: number;
  countyTaxRate: number;
  cityTaxRate: number;
  schoolTaxRate: number;
  specialTaxRate: number;
  homesteadExemption: number;
  homesteadExemptionType: 'percentage' | 'fixed';
  assessmentValue: number;
  taxableValue: number;
  countyTax: number;
  cityTax: number;
  schoolTax: number;
  specialTax: number;
  totalTax: number;
  monthlyTax: number;
  effectiveTaxRate: number;
}

export default function PropertyTaxCalculator() {
  const [details, setDetails] = useState<PropertyTaxDetails>({
    homeValue: 500000,
    assessmentRatio: 80,
    countyTaxRate: 1.2,
    cityTaxRate: 0.8,
    schoolTaxRate: 1.5,
    specialTaxRate: 0.3,
    homesteadExemption: 50000,
    homesteadExemptionType: 'fixed',
    assessmentValue: 0,
    taxableValue: 0,
    countyTax: 0,
    cityTax: 0,
    schoolTax: 0,
    specialTax: 0,
    totalTax: 0,
    monthlyTax: 0,
    effectiveTaxRate: 0,
  });

  // Calculate property tax details
  const calculatePropertyTax = () => {
    const homeValue = details.homeValue;
    const assessmentRatio = details.assessmentRatio / 100;
    const homesteadExemption = details.homesteadExemptionType === 'percentage' 
      ? (details.homesteadExemption / 100) * homeValue 
      : details.homesteadExemption;
    
    // Calculate assessment value
    const assessmentValue = homeValue * assessmentRatio;
    
    // Calculate taxable value after homestead exemption
    const taxableValue = Math.max(0, assessmentValue - homesteadExemption);
    
    // Calculate individual tax components
    const countyTax = (taxableValue * details.countyTaxRate) / 100;
    const cityTax = (taxableValue * details.cityTaxRate) / 100;
    const schoolTax = (taxableValue * details.schoolTaxRate) / 100;
    const specialTax = (taxableValue * details.specialTaxRate) / 100;
    
    // Calculate totals
    const totalTax = countyTax + cityTax + schoolTax + specialTax;
    const monthlyTax = totalTax / 12;
    const effectiveTaxRate = (totalTax / homeValue) * 100;

    setDetails(prev => ({
      ...prev,
      assessmentValue: Math.round(assessmentValue * 100) / 100,
      taxableValue: Math.round(taxableValue * 100) / 100,
      countyTax: Math.round(countyTax * 100) / 100,
      cityTax: Math.round(cityTax * 100) / 100,
      schoolTax: Math.round(schoolTax * 100) / 100,
      specialTax: Math.round(specialTax * 100) / 100,
      totalTax: Math.round(totalTax * 100) / 100,
      monthlyTax: Math.round(monthlyTax * 100) / 100,
      effectiveTaxRate: Math.round(effectiveTaxRate * 100) / 100,
    }));
  };

  // Auto-calculate when inputs change
  useEffect(() => {
    calculatePropertyTax();
  }, [details.homeValue, details.assessmentRatio, details.countyTaxRate, details.cityTaxRate, details.schoolTaxRate, details.specialTaxRate, details.homesteadExemption, details.homesteadExemptionType]);

  const tool = getToolById('property-tax-calculator-online');

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                Property Tax Calculator
              </h2>
            </div>
            <p className="text-sm text-base-content/70">
              Estimate annual property tax based on home value and local tax rates
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Home Value (₹)</span>
              </label>
              <input
                type="number"
                value={details.homeValue}
                onChange={(e) => setDetails({ ...details, homeValue: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                step="10000"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Assessment Ratio (%)</span>
              </label>
              <input
                type="number"
                value={details.assessmentRatio}
                onChange={(e) => setDetails({ ...details, assessmentRatio: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="100"
                step="1"
              />
              <div className="mt-1 text-xs text-base-content/60">
                Percentage of home value used for tax assessment (typically 70-90%)
              </div>
            </div>

            <div className="divider">Tax Rates (per ₹100 of assessed value)</div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">County Tax Rate</span>
              </label>
              <input
                type="number"
                value={details.countyTaxRate}
                onChange={(e) => setDetails({ ...details, countyTaxRate: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="10"
                step="0.1"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">City Tax Rate</span>
              </label>
              <input
                type="number"
                value={details.cityTaxRate}
                onChange={(e) => setDetails({ ...details, cityTaxRate: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="10"
                step="0.1"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">School Tax Rate</span>
              </label>
              <input
                type="number"
                value={details.schoolTaxRate}
                onChange={(e) => setDetails({ ...details, schoolTaxRate: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="10"
                step="0.1"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Special Tax Rate</span>
              </label>
              <input
                type="number"
                value={details.specialTaxRate}
                onChange={(e) => setDetails({ ...details, specialTaxRate: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="0"
                max="10"
                step="0.1"
              />
            </div>

            <div className="divider">Homestead Exemption</div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Exemption Amount</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={details.homesteadExemption}
                  onChange={(e) => setDetails({ ...details, homesteadExemption: Number(e.target.value) })}
                  className="input input-bordered flex-1"
                  min="0"
                  step="1000"
                />
                <select
                  value={details.homesteadExemptionType}
                  onChange={(e) => setDetails({ ...details, homesteadExemptionType: e.target.value as 'percentage' | 'fixed' })}
                  className="select select-bordered"
                >
                  <option value="fixed">₹</option>
                  <option value="percentage">%</option>
                </select>
              </div>
              <div className="mt-1 text-xs text-base-content/60">
                Tax exemption for primary residence
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Property Tax Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Home Value:</span>
                  <span className="font-bold text-lg text-primary">₹{details.homeValue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Assessment Value:</span>
                  <span className="font-semibold text-info">₹{details.assessmentValue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Taxable Value:</span>
                  <span className="font-semibold text-warning">₹{details.taxableValue.toLocaleString()}</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">County Tax:</span>
                  <span className="font-semibold">₹{details.countyTax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">City Tax:</span>
                  <span className="font-semibold">₹{details.cityTax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">School Tax:</span>
                  <span className="font-semibold">₹{details.schoolTax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Special Tax:</span>
                  <span className="font-semibold">₹{details.specialTax.toLocaleString()}</span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Total Annual Tax:</span>
                  <span className="font-bold text-lg text-error">₹{details.totalTax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Monthly Tax:</span>
                  <span className="font-semibold text-success">₹{details.monthlyTax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Effective Tax Rate:</span>
                  <span className="font-semibold text-warning">{details.effectiveTaxRate}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tax Breakdown Chart */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">Tax Breakdown</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-500 rounded"></div>
                  <span className="text-sm">County Tax: ₹{details.countyTax.toLocaleString()}</span>
                  <span className="text-xs text-base-content/60">
                    ({details.countyTaxRate}% rate)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500 rounded"></div>
                  <span className="text-sm">City Tax: ₹{details.cityTax.toLocaleString()}</span>
                  <span className="text-xs text-base-content/60">
                    ({details.cityTaxRate}% rate)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                  <span className="text-sm">School Tax: ₹{details.schoolTax.toLocaleString()}</span>
                  <span className="text-xs text-base-content/60">
                    ({details.schoolTaxRate}% rate)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-purple-500 rounded"></div>
                  <span className="text-sm">Special Tax: ₹{details.specialTax.toLocaleString()}</span>
                  <span className="text-xs text-base-content/60">
                    ({details.specialTaxRate}% rate)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Property Taxes</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Property taxes are annual taxes levied by local governments based on the assessed value of real estate. They fund essential services like schools, roads, police, fire protection, and local government operations. The amount you pay depends on your property's assessed value and local tax rates.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Tax Components:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• County Tax: Funds county government services</li>
                  <li>• City Tax: Funds municipal services</li>
                  <li>• School Tax: Funds public education</li>
                  <li>• Special Tax: Funds specific projects or services</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Assessment Process:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Property is assessed at market value</li>
                  <li>• Assessment ratio applied (70-90% typically)</li>
                  <li>• Homestead exemptions may apply</li>
                  <li>• Tax rates applied to taxable value</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}
      <ToolFAQ faqs={tool?.faqs || []} />
    </div>
  );
} 