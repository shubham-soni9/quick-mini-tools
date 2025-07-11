const fs = require('fs');
const path = require('path');

// Read the construction tools file
const constructionToolsPath = path.join(__dirname, '../app/components/tools-categories/construction-tools.ts');
const constructionToolsContent = fs.readFileSync(constructionToolsPath, 'utf8');

// Extract tool information using regex
const toolRegex = /{\s*id:\s*"([^"]+)",\s*name:\s*"([^"]+)",\s*description:\s*"([^"]+)"/g;
const tools = [];
let match;

while ((match = toolRegex.exec(constructionToolsContent)) !== null) {
  tools.push({
    id: match[1],
    name: match[2],
    description: match[3]
  });
}

// Function to convert kebab-case to PascalCase
function kebabToPascal(kebab) {
  return kebab.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join('');
}

// Function to convert kebab-case to Title Case
function kebabToTitle(kebab) {
  return kebab.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ');
}

// Base directory for construction tools
const baseDir = path.join(__dirname, '../app/components/tools/construction');

// Ensure the construction directory exists
if (!fs.existsSync(baseDir)) {
  fs.mkdirSync(baseDir, { recursive: true });
}

// Skip tools that already exist (like Area Calculator)
const existingTools = ['area-calculator'];

// Generate files for each tool
tools.forEach(tool => {
  // Skip if tool already exists
  if (existingTools.includes(tool.id)) {
    console.log(`Skipping existing tool: ${tool.name}`);
    return;
  }

  const folderName = kebabToTitle(tool.name);
  const folderPath = path.join(baseDir, folderName);
  
  // Create folder
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
  }
  
  const componentName = kebabToPascal(tool.id);
  
  // Generate main component file
  const mainComponentContent = `"use client";

import { useState, useEffect } from 'react';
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
  ResponsiveContainer
} from 'recharts';

export default function ${componentName}() {
  const [result, setResult] = useState(0);
  
  const calculate = () => {
    // TODO: Implement calculation logic
    setResult(Math.random() * 100);
  };
  
  return (
    <div className="space-y-3">
      <div className="card bg-base-100">
        <div className="card-body">
          <h3 className="card-title">${tool.name}</h3>
          <p className="text-base-content/70">${tool.description}</p>
          <button onClick={calculate} className="btn btn-primary">
            Calculate
          </button>
          {result > 0 && (
            <div className="mt-4">
              <p className="text-lg font-bold">Result: {result.toFixed(2)}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}`;

  // Generate about component file
  const aboutComponentContent = `import React from "react";

const ${componentName}About = () => {
  return (
    <div className="card bg-base-100">
      <div className="card-body">
        <div className="text-base">
          <div className="prose prose-base max-w-none">
            <h4 className="text-xl font-semibold mb-3">About ${tool.name}</h4>
            <p className="text-base-content/80 leading-relaxed mb-4">
              ${tool.description}
            </p>
            <p className="text-base-content/80 leading-relaxed">
              This calculator helps you perform ${tool.name.toLowerCase()} calculations quickly and accurately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ${componentName}About;`;

  // Generate FAQ file
  const faqContent = `export const ${tool.id.replace(/-/g, '')}FAQs = [
  {
    question: "What is ${tool.name}?",
    answer: "${tool.description}"
  },
  {
    question: "How do I use this calculator?",
    answer: "Enter the required parameters and click calculate to get your result."
  },
  {
    question: "What units does this calculator use?",
    answer: "The calculator uses standard SI units for all calculations."
  }
];`;

  // Write files
  fs.writeFileSync(path.join(folderPath, `${componentName}.tsx`), mainComponentContent);
  fs.writeFileSync(path.join(folderPath, `${componentName}About.tsx`), aboutComponentContent);
  fs.writeFileSync(path.join(folderPath, `${tool.id.replace(/-/g, '')}Faqs.ts`), faqContent);
  
  console.log(`Generated files for: ${tool.name}`);
});

// Generate updated tool component registry content
let registryImports = '';
let componentRegistry = '';
let aboutComponents = '';
let faqData = '';

tools.forEach(tool => {
  // Skip existing tools
  if (existingTools.includes(tool.id)) {
    return;
  }

  const componentName = kebabToPascal(tool.id);
  const folderName = kebabToTitle(tool.name);
  
  registryImports += `import ${componentName} from '../tools/construction/${folderName}/${componentName}';\n`;
  registryImports += `import ${componentName}About from '../tools/construction/${folderName}/${componentName}About';\n`;
  registryImports += `import { ${tool.id.replace(/-/g, '')}FAQs } from '../tools/construction/${folderName}/${tool.id.replace(/-/g, '')}Faqs';\n`;
  
  componentRegistry += `  "${tool.id}": ${componentName},\n`;
  aboutComponents += `    "${tool.id}": ${componentName}About,\n`;
  faqData += `    "${tool.id}": ${tool.id.replace(/-/g, '')}FAQs,\n`;
});

// Read the existing registry file
const registryPath = path.join(__dirname, '../app/components/utils/toolComponentRegistry.tsx');
let registryContent = fs.readFileSync(registryPath, 'utf8');

// Find the position to insert new imports (after existing imports)
const importEndIndex = registryContent.lastIndexOf('import');
const importEndLine = registryContent.indexOf('\n', importEndIndex) + 1;
const beforeImports = registryContent.substring(0, importEndLine);
const afterImports = registryContent.substring(importEndLine);

// Insert new imports
const newRegistryContent = beforeImports + registryImports + afterImports;

// Find and update component registry
const componentRegistryStart = newRegistryContent.indexOf('const componentRegistry: Record<string, React.ComponentType> = {');
const componentRegistryEnd = newRegistryContent.indexOf('};', componentRegistryStart) + 2;
const beforeComponentRegistry = newRegistryContent.substring(0, componentRegistryEnd);
const afterComponentRegistry = newRegistryContent.substring(componentRegistryEnd);

const updatedComponentRegistry = beforeComponentRegistry + componentRegistry + afterComponentRegistry;

// Find and update about components
const aboutComponentsStart = updatedComponentRegistry.indexOf('const aboutComponents: Record<string, React.ComponentType> = {');
const aboutComponentsEnd = updatedComponentRegistry.indexOf('};', aboutComponentsStart) + 2;
const beforeAboutComponents = updatedComponentRegistry.substring(0, aboutComponentsEnd);
const afterAboutComponents = updatedComponentRegistry.substring(aboutComponentsEnd);

const updatedAboutComponents = beforeAboutComponents + aboutComponents + afterAboutComponents;

// Find and update FAQ data
const faqDataStart = updatedAboutComponents.indexOf('const faqData: Record<string, Array<{ question: string; answer: string }>> = {');
const faqDataEnd = updatedAboutComponents.indexOf('};', faqDataStart) + 2;
const beforeFaqData = updatedAboutComponents.substring(0, faqDataEnd);
const afterFaqData = updatedAboutComponents.substring(faqDataEnd);

const finalRegistryContent = beforeFaqData + faqData + afterFaqData;

// Write updated registry file
fs.writeFileSync(registryPath, finalRegistryContent);

console.log(`\nGenerated ${tools.length - existingTools.length} construction tools:`);
tools.forEach(tool => {
  if (!existingTools.includes(tool.id)) {
    console.log(`- ${tool.name} (${tool.id})`);
  }
});

console.log('\nUpdated toolComponentRegistry.tsx with all construction tools');
console.log('\nScript completed successfully!'); 