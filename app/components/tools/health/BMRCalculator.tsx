"use client";

import { useState, useEffect } from "react";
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
import GenericFAQ from "../faqs/GenericFAQ";
import { bmrCalculatorFAQs } from "../faqs/data";

interface Inputs {
  gender: "male" | "female";
  age: number;
  weight: number;
  height: number;
  activityLevel: "sedentary" | "light" | "moderate" | "active" | "veryActive";
}

interface Results {
  bmr: number;
  maintenanceCalories: number;
  activityMultiplier: number;
  activityDescription: string;
}

export default function BMRCalculator() {
  const [inputs, setInputs] = useState<Inputs>({
    gender: "male",
    age: 30,
    weight: 70, // kg
    height: 170, // cm
    activityLevel: "moderate",
  });

  const [results, setResults] = useState<Results>({
    bmr: 0,
    maintenanceCalories: 0,
    activityMultiplier: 0,
    activityDescription: "",
  });

  const [copied, setCopied] = useState<null | "summary">(null);
  const [activeChart, setActiveChart] = useState<'pie' | 'line' | 'bar'>('pie');

  const calculateBMR = () => {
    // Mifflin-St Jeor Equation
    let bmr = 0;
    if (inputs.gender === "male") {
      bmr = 10 * inputs.weight + 6.25 * inputs.height - 5 * inputs.age + 5;
    } else {
      bmr = 10 * inputs.weight + 6.25 * inputs.height - 5 * inputs.age - 161;
    }

    // Activity multipliers
    let activityMultiplier = 1.2;
    let activityDescription = "Sedentary (little or no exercise)";
    
    switch(inputs.activityLevel) {
      case "sedentary":
        activityMultiplier = 1.2;
        activityDescription = "Sedentary (little or no exercise)";
        break;
      case "light":
        activityMultiplier = 1.375;
        activityDescription = "Lightly active (light exercise 1-3 days/week)";
        break;
      case "moderate":
        activityMultiplier = 1.55;
        activityDescription = "Moderately active (moderate exercise 3-5 days/week)";
        break;
      case "active":
        activityMultiplier = 1.725;
        activityDescription = "Very active (hard exercise 6-7 days/week)";
        break;
      case "veryActive":
        activityMultiplier = 1.9;
        activityDescription = "Extra active (very hard exercise & physical job)";
        break;
    }

    const maintenanceCalories = Math.round(bmr * activityMultiplier);

    setResults({
      bmr: Math.round(bmr),
      maintenanceCalories,
      activityMultiplier,
      activityDescription,
    });
  };

  useEffect(() => {
    calculateBMR();
  }, [inputs]);

  const copySummary = () => {
    const text = `BMR Calculator Summary\n\nGender: ${inputs.gender === "male" ? "Male" : "Female"}\nAge: ${inputs.age}\nWeight: ${inputs.weight} kg\nHeight: ${inputs.height} cm\nActivity Level: ${inputs.activityLevel}\n\nResults:\nBMR: ${results.bmr} calories/day\nMaintenance Calories: ${results.maintenanceCalories} calories/day\nActivity Level: ${results.activityDescription}`;
    
    navigator.clipboard.writeText(text);
    setCopied("summary");
    setTimeout(() => setCopied(null), 1000);
  };

  const pieChartData = [
    { name: 'BMR', value: results.bmr },
    { name: 'Activity Calories', value: results.maintenanceCalories - results.bmr }
  ];

  const lineChartData = [
    { name: 'Sedentary', value: Math.round(results.bmr * 1.2) },
    { name: 'Light', value: Math.round(results.bmr * 1.375) },
    { name: 'Moderate', value: Math.round(results.bmr * 1.55) },
    { name: 'Active', value: Math.round(results.bmr * 1.725) },
    { name: 'Very Active', value: Math.round(results.bmr * 1.9) }
  ];

  const barChartData = [
    { name: 'Weight Loss (20% deficit)', value: Math.round(results.maintenanceCalories * 0.8) },
    { name: 'Mild Weight Loss (10% deficit)', value: Math.round(results.maintenanceCalories * 0.9) },
    { name: 'Maintenance', value: results.maintenanceCalories },
    { name: 'Mild Weight Gain (10% surplus)', value: Math.round(results.maintenanceCalories * 1.1) },
    { name: 'Weight Gain (20% surplus)', value: Math.round(results.maintenanceCalories * 1.2) }
  ];

  const COLORS = ['#36A2EB', '#FF6384', '#4BC0C0', '#FFCD56', '#9966FF'];

  const tool = getToolById("bmr-calculator-basal-metabolic-rate");

  return (
    <div className="space-y-3 mx-auto">
      <div className="flex flex-col lg:flex-row gap-2">
        {/* Input Section */}
        <div className="card bg-base-100 shadow-xs h-fit">
          <div className="card-body space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h2 className="card-title text-md md:text-xl font-bold text-base-content">
                BMR Calculator
              </h2>
              <button
                onClick={copySummary}
                className="btn btn-primary btn-sm gap-1 sm:gap-2 shadow-sm hover:shadow-md transition-all duration-200"
              >
                {copied === "summary" ? "Copied!" : "Copy Summary"}
              </button>
            </div>
            <p className="text-sm text-base-content/70">
              Calculate your Basal Metabolic Rate (BMR) and daily calorie needs
            </p>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Gender</span>
              </label>
              <select
                value={inputs.gender}
                onChange={(e) => setInputs({ ...inputs, gender: e.target.value as "male" | "female" })}
                className="select select-bordered w-full"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Age (years)</span>
              </label>
              <input
                type="number"
                value={inputs.age}
                onChange={(e) => setInputs({ ...inputs, age: Number(e.target.value) })}
                className="input input-bordered w-full"
                min="15"
                max="120"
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
                max="300"
                step="0.1"
              />
            </div>
            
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
              />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium text-base-content">Activity Level</span>
              </label>
              <select
                value={inputs.activityLevel}
                onChange={(e) => setInputs({ ...inputs, activityLevel: e.target.value as any })}
                className="select select-bordered w-full"
              >
                <option value="sedentary">Sedentary (little or no exercise)</option>
                <option value="light">Lightly active (light exercise 1-3 days/week)</option>
                <option value="moderate">Moderately active (moderate exercise 3-5 days/week)</option>
                <option value="active">Very active (hard exercise 6-7 days/week)</option>
                <option value="veryActive">Extra active (very hard exercise & physical job)</option>
              </select>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="space-y-3 flex-1">
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <h3 className="card-title text-base">BMR Results</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Basal Metabolic Rate (BMR):</span>
                  <span className="font-bold text-lg text-primary">{results.bmr.toLocaleString()} calories/day</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Activity Level:</span>
                  <span className="font-semibold">{results.activityDescription}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base-content/70">Maintenance Calories:</span>
                  <span className="font-semibold text-success">{results.maintenanceCalories.toLocaleString()} calories/day</span>
                </div>
                <div className="divider"></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-base-200 p-3 rounded-lg">
                    <div className="text-sm text-base-content/70">Weight Loss (20% deficit)</div>
                    <div className="font-semibold">{Math.round(results.maintenanceCalories * 0.8).toLocaleString()} cal</div>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg">
                    <div className="text-sm text-base-content/70">Mild Weight Loss (10% deficit)</div>
                    <div className="font-semibold">{Math.round(results.maintenanceCalories * 0.9).toLocaleString()} cal</div>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg">
                    <div className="text-sm text-base-content/70">Mild Weight Gain (10% surplus)</div>
                    <div className="font-semibold">{Math.round(results.maintenanceCalories * 1.1).toLocaleString()} cal</div>
                  </div>
                  <div className="bg-base-200 p-3 rounded-lg">
                    <div className="text-sm text-base-content/70">Weight Gain (20% surplus)</div>
                    <div className="font-semibold">{Math.round(results.maintenanceCalories * 1.2).toLocaleString()} cal</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Charts Section */}
          <div className="card bg-base-100 shadow-xs">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="card-title text-base">Visual Analysis</h3>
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
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value) => [`${value} calories`, 'Daily Calories']}
                      />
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
                        formatter={(value) => [`${value} calories`, 'Daily Calories']}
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
                        formatter={(value) => [`${value} calories`, 'Daily Calories']}
                      />
                      <Legend />
                      <Bar dataKey="value" fill="#8884d8">
                        {barChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* About Section */}
      <div className="card bg-base-100 shadow-xs">
        <div className="card-body">
          <h3 className="card-title text-base">About Basal Metabolic Rate (BMR)</h3>
          <div className="space-y-3 text-sm">
            <p className="text-base-content/80 leading-relaxed">
              Your Basal Metabolic Rate (BMR) is the number of calories your body needs to maintain basic physiological functions at rest, such as breathing, circulation, and cell production. It accounts for about 60-75% of your total daily calorie expenditure.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Key Factors Affecting BMR:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Body size and composition (more muscle = higher BMR)</li>
                  <li>• Age (BMR decreases with age)</li>
                  <li>• Gender (men typically have higher BMR)</li>
                  <li>• Genetics (some people naturally burn more calories)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">How to Use BMR:</h4>
                <ul className="space-y-1 text-xs">
                  <li>• Weight loss: Consume fewer calories than your maintenance level</li>
                  <li>• Weight gain: Consume more calories than your maintenance level</li>
                  <li>• Maintenance: Match calorie intake to your maintenance level</li>
                  <li>• Adjust for activity level to get total daily energy expenditure</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}
      <GenericFAQ 
        faqs={bmrCalculatorFAQs} 
        title="BMR Calculator FAQs"
        accordionName="bmr-faq"
      />
    </div>
  );
}
