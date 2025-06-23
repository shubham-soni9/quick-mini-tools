"use client";

import { useState, useEffect } from "react";
import ToolFAQ from "./ToolFAQ";
import { getToolById } from "../tools-categories";
import {
  LineChart,
  Line,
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
  ResponsiveContainer,
} from "recharts";

interface Inputs {
  height: number;
  weight: number;
  age: number;
  gender: string;
}

interface Results {
  bmi: number;
  category: string;
  healthyWeightRange: string;
}

export default function BMICalculator() {
  const [inputs, setInputs] = useState<Inputs>({
    height: 170,
    weight: 70,
    age: 30,
    gender: "male",
  });

  const [results, setResults] = useState<Results>({
    bmi: 0,
    category: "",
    healthyWeightRange: "",
  });

  const [copied, setCopied] = useState<null | "summary">(null);
  const [activeChart, setActiveChart] = useState<'pie' | 'line' | 'bar'>('pie');

  const calculateBMI = () => {
    const heightInMeters = inputs.height / 100;
    const bmi = inputs.weight / (heightInMeters * heightInMeters);
    
    let category = "";
    if (bmi < 18.5) category = "Underweight";
    else if (bmi >= 18.5 && bmi < 25) category = "Normal weight";
    else if (bmi >= 25 && bmi < 30) category = "Overweight";
    else category = "Obese";

    // Calculate healthy weight range for height (BMI 18.5 to 24.9)
    const minHealthyWeight = 18.5 * (heightInMeters * heightInMeters);
    const maxHealthyWeight = 24.9 * (heightInMeters * heightInMeters);
    const healthyWeightRange = `${minHealthyWeight.toFixed(1)}kg - ${maxHealthyWeight.toFixed(1)}kg`;

    setResults({
      bmi,
      category,
      healthyWeightRange,
    });
  };

  useEffect(() => {
    calculateBMI();
  }, [inputs]);

  const copySummary = () => {
    const text = `BMI Calculator Summary\n\nHeight: ${inputs.height}cm\nWeight: ${inputs.weight}kg\nAge: ${inputs.age}\nGender: ${inputs.gender}\n\nResults:\nBMI: ${results.bmi.toFixed(1)}\nCategory: ${results.category}\nHealthy Weight Range: ${results.healthyWeightRange}`;
    
    navigator.clipboard.writeText(text);
    setCopied("summary");
    setTimeout(() => setCopied(null), 1000);
  };

  const pieChartData = [
    { name: 'Underweight', value: 18.5, color: '#36A2EB' },
    { name: 'Normal', value: 6.5, color: '#4BC0C0' },
    { name: 'Overweight', value: 5, color: '#FFCD56' },
    { name: 'Obese', value: 5, color: '#FF6384' }
  ];

  const lineChartData = [
    { name: 'Underweight', value: 18.5 },
    { name: 'Normal', value: 25 },
    { name: 'Overweight', value: 30 },
    { name: 'Obese', value: 40 }
  ];

  const barChartData = [
    { name: 'Underweight', value: 18.5, color: '#36A2EB' },
    { name: 'Normal', value: 25, color: '#4BC0C0' },
    { name: 'Overweight', value: 30, color: '#FFCD56' },
    { name: 'Obese', value: 40, color: '#FF6384' }
  ];

  const tool = getToolById("bmi-calculator-body-mass-index");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                BMI Calculator
              </h2>
              <button
                onClick={copySummary}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate your Body Mass Index (BMI) to assess your weight status
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Height (cm)</span>
              </label>
              <input
                type="number"
                value={inputs.height}
                onChange={(e) => setInputs({ ...inputs, height: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="100"
                max="250"
                step="1"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Weight (kg)</span>
              </label>
              <input
                type="number"
                value={inputs.weight}
                onChange={(e) => setInputs({ ...inputs, weight: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="30"
                max="200"
                step="0.1"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Age</span>
              </label>
              <input
                type="number"
                value={inputs.age}
                onChange={(e) => setInputs({ ...inputs, age: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="2"
                max="120"
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Gender</span>
              </label>
              <select
                value={inputs.gender}
                onChange={(e) => setInputs({ ...inputs, gender: e.target.value })}
                className="select select-bordered w-full"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">BMI Results</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Your BMI:</span>
                  <span className={`font-bold text-lg ${
                    results.bmi < 18.5 ? 'text-blue-500' : 
                    results.bmi < 25 ? 'text-green-500' : 
                    results.bmi < 30 ? 'text-yellow-500' : 'text-red-500'
                  }`}>
                    {results.bmi.toFixed(1)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Category:</span>
                  <span className={`font-semibold ${
                    results.category === 'Underweight' ? 'text-blue-500' : 
                    results.category === 'Normal weight' ? 'text-green-500' : 
                    results.category === 'Overweight' ? 'text-yellow-500' : 'text-red-500'
                  }`}>
                    {results.category}
                  </span>
                </div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Healthy Weight Range:</span>
                  <span className="font-semibold text-success">{results.healthyWeightRange}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">For your height ({inputs.height}cm):</span>
                  <span className="font-semibold">{results.healthyWeightRange}</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Charts Section */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="card-title text-base">BMI Categories</h3>
                <div className="flex gap-1">
                  <button
                    onClick={() => setActiveChart('pie')}
                    className={`btn btn-xs ${activeChart === 'pie' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Pie
                  </button>
                  <button
                    onClick={() => setActiveChart('line')}
                    className={`btn btn-xs ${activeChart === 'line' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Line
                  </button>
                  <button
                    onClick={() => setActiveChart('bar')}
                    className={`btn btn-xs ${activeChart === 'bar' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Bar
                  </button>
                </div>
              </div>
              <div className="h-64">
                {activeChart === 'pie' && (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieChartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {pieChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                )}
                {activeChart === 'line' && (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={lineChartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip 
                        formatter={(value) => [`BMI ${value}`, 'Threshold']}
                        labelFormatter={(label) => `${label} Category`}
                      />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#8884d8" 
                        strokeWidth={2}
                        activeDot={{ r: 8 }} 
                      />
                    </LineChart>
                  </ResponsiveContainer>
                )}
                {activeChart === 'bar' && (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barChartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip 
                        formatter={(value) => [`BMI ${value}`, 'Threshold']}
                        labelFormatter={(label) => `${label} Category`}
                      />
                      <Legend />
                      <Bar dataKey="value" fill="#8884d8">
                        {barChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
              <div className="mt-4 text-center">
                <div className="badge badge-primary mr-2">Underweight: BMI &lt; 18.5</div>
                <div className="badge badge-success mr-2">Normal: 18.5-24.9</div>
                <div className="badge badge-warning mr-2">Overweight: 25-29.9</div>
                <div className="badge badge-error">Obese: BMI ≥ 30</div>
              </div>
            </div>
          </div>
          
          {/* BMI Table */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">BMI Categories</h3>
              <div className="overflow-x-auto">
                <table className="table table-zebra w-full">
                  <thead>
                    <tr>
                      <th>BMI</th>
                      <th>Category</th>
                      <th>Health Risk</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className={results.bmi < 18.5 ? "bg-blue-50" : ""}>
                      <td className="font-mono">&lt; 18.5</td>
                      <td>Underweight</td>
                      <td>Possible nutritional deficiency and osteoporosis</td>
                    </tr>
                    <tr className={results.bmi >= 18.5 && results.bmi < 25 ? "bg-green-50" : ""}>
                      <td className="font-mono">18.5 - 24.9</td>
                      <td>Normal weight</td>
                      <td>Low risk (healthy range)</td>
                    </tr>
                    <tr className={results.bmi >= 25 && results.bmi < 30 ? "bg-yellow-50" : ""}>
                      <td className="font-mono">25 - 29.9</td>
                      <td>Overweight</td>
                      <td>Moderate risk of developing heart disease, high blood pressure, stroke, diabetes</td>
                    </tr>
                    <tr className={results.bmi >= 30 ? "bg-red-50" : ""}>
                      <td className="font-mono">≥ 30</td>
                      <td>Obese</td>
                      <td>High risk of developing heart disease, high blood pressure, stroke, diabetes</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About BMI (Body Mass Index)</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Body Mass Index (BMI) is a simple index of weight-for-height that is commonly used to classify underweight, overweight and obesity in adults. It is defined as a person's weight in kilograms divided by the square of his height in meters (kg/m²).
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">BMI Interpretation:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• BMI &lt; 18.5: Underweight</li>
                  <li>• BMI 18.5-24.9: Normal weight</li>
                  <li>• BMI 25-29.9: Overweight</li>
                  <li>• BMI ≥ 30: Obese</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Important Notes:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• BMI is not diagnostic - consult a healthcare provider</li>
                  <li>• BMI may overestimate body fat in athletes</li>
                  <li>• BMI may underestimate body fat in older persons</li>
                  <li>• BMI doesn't account for muscle mass or fat distribution</li>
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