"use client";

import { useState } from "react";

const categories = [
  { name: "All", slug: "all" },
  { name: "Calculators", slug: "calculators" },
  { name: "Financial", slug: "financial" },
  { name: "Converters", slug: "converters" },
  { name: "Generators", slug: "generators" },
  // Add more categories as needed
];

export default function CategoryNav() {
  const [active, setActive] = useState("all");

  return (
    <nav className="container mt-8 mb-8">
      <h2 className="text-xl font-bold text-primary mb-2">Categories</h2>
      <ul className="flex gap-2 w-full overflow-x-auto rounded-lg bg-white py-4 px-4 shadow border sm:flex-nowrap">
        {categories.map((cat) => (
          <li key={cat.slug} className="flex-shrink-0">
            <a
              href={`#category-${cat.slug}`}
              className={`px-2 py-3 rounded-lg font-semibold transition-colors ${active === cat.slug ? "bg-primary text-grey-900" : "text-gray-500 hover:text-gray-900"}`}
              onClick={() => setActive(cat.slug)}
            >
              {cat.name}
            </a>
          </li>
        ))}
      </ul>
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.15s ease;
        }
      `}</style>
    </nav>
  );
} 