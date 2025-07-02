"use client";

import Link from "next/link";
import { categories, tools } from "./constants";

interface FeatureHighlight {
  text: string;
}

interface Stat {
  value: string;
  label: string;
}

interface CollectionCardProps {
  icon: string;
  title: string;
  description: string;
  features: FeatureHighlight[];
  stats: Stat[];
  linkHref: string;
  linkText: string;
  linkButtonClass: string;
  gradientFrom: string;
  gradientTo: string;
  borderColor: string;
  dotColor: string;
  statColor: string;
}

function CollectionCard({
  icon,
  title,
  description,
  features,
  stats,
  linkHref,
  linkText,
  linkButtonClass,
  gradientFrom,
  gradientTo,
  borderColor,
  dotColor,
  statColor
}: CollectionCardProps) {
  return (
    <div className="mb-6">
      <div className={`bg-gradient-to-r ${gradientFrom} ${gradientTo} rounded-xl p-6 border ${borderColor}`}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-start space-x-3">
            <div className="text-4xl">{icon}</div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-base-content mb-2">
                {title}
              </h3>
              <p className="text-base-content/70 mb-3 text-base">
                {description}
              </p>
              
              {/* Feature highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className={`w-1.5 h-1.5 ${dotColor} rounded-full`}></div>
                    <span className="text-xs text-base-content/80">{feature.text}</span>
                  </div>
                ))}
              </div>
              
              {/* Stats */}
              <div className="flex flex-wrap gap-4 text-xs">
                {stats.map((stat, index) => (
                  <div key={index} className="flex items-center space-x-1">
                    <span className={`font-semibold ${statColor}`}>{stat.value}</span>
                    <span className="text-base-content/70">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-center lg:items-end space-y-3">
            <Link href={linkHref} className={`btn ${linkButtonClass} btn-md`}>
              {linkText}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ToolsSection() {
  const collections = [
    {
      icon: "🧮",
      title: "Calculator Collection",
      description: "Discover our extensive library of specialized calculators designed to solve real-world problems across multiple domains.",
      features: [
        { text: "Financial planning & investment tools" },
        { text: "Health & fitness calculators" },
        { text: "Scientific & engineering formulas" },
        { text: "Unit converters & measurements" }
      ],
      stats: [
        { value: "100+", label: "Specialized Calculators" },
        { value: "15+", label: "Categories" },
        { value: "24/7", label: "Available" }
      ],
      linkHref: "/calculators",
      linkText: "Browse All Calculators",
      linkButtonClass: "btn-primary",
      gradientFrom: "from-blue-50 to-indigo-50",
      gradientTo: "dark:from-blue-900/20 dark:to-indigo-900/20",
      borderColor: "border-blue-200 dark:border-blue-800",
      dotColor: "bg-blue-500",
      statColor: "text-blue-600 dark:text-blue-400"
    },
    {
      icon: "🔄",
      title: "Converters Collection",
      description: "Transform values between different units, formats, and systems with our comprehensive converter tools.",
      features: [
        { text: "Unit & measurement converters" },
        { text: "Currency & exchange rates" },
        { text: "Data format conversions" },
        { text: "Time zone & date tools" }
      ],
      stats: [
        { value: "50+", label: "Converter Tools" },
        { value: "200+", label: "Unit Types" },
        { value: "Real-time", label: "Updates" }
      ],
      linkHref: "/converters",
      linkText: "Browse All Converters",
      linkButtonClass: "btn-success",
      gradientFrom: "from-green-50 to-emerald-50",
      gradientTo: "dark:from-green-900/20 dark:to-emerald-900/20",
      borderColor: "border-green-200 dark:border-green-800",
      dotColor: "bg-green-500",
      statColor: "text-green-600 dark:text-green-400"
    },
    {
      icon: "⚡",
      title: "Generators Collection",
      description: "Create, generate, and produce various types of content, codes, and data with our powerful generator tools.",
      features: [
        { text: "Password & security generators" },
        { text: "Code & hash generators" },
        { text: "Data & text generators" },
        { text: "ID & reference generators" }
      ],
      stats: [
        { value: "30+", label: "Generator Tools" },
        { value: "Secure", label: "Algorithms" },
        { value: "Instant", label: "Results" }
      ],
      linkHref: "/generators",
      linkText: "Browse All Generators",
      linkButtonClass: "btn-secondary",
      gradientFrom: "from-purple-50 to-violet-50",
      gradientTo: "dark:from-purple-900/20 dark:to-violet-900/20",
      borderColor: "border-purple-200 dark:border-purple-800",
      dotColor: "bg-purple-500",
      statColor: "text-purple-600 dark:text-purple-400"
    }
  ];

  return (
    <section id="tools" className="scroll-mt-16 mt-8">
      <div className="container mx-auto px-4 sm:px-6">
        {collections.map((collection, index) => (
          <CollectionCard
            key={index}
            icon={collection.icon}
            title={collection.title}
            description={collection.description}
            features={collection.features}
            stats={collection.stats}
            linkHref={collection.linkHref}
            linkText={collection.linkText}
            linkButtonClass={collection.linkButtonClass}
            gradientFrom={collection.gradientFrom}
            gradientTo={collection.gradientTo}
            borderColor={collection.borderColor}
            dotColor={collection.dotColor}
            statColor={collection.statColor}
          />
        ))}
      </div>
    </section>
  );
}