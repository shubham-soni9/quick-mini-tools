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
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [active, setActive] = useState("all");

  return (
    <nav className="container mt-8 mb-8">
      {/* Mobile Hamburger */}
      <div className="flex justify-between sm:hidden">
        <h2 className="text-xl font-bold text-primary">Categories</h2>
        <button
          className="p-2 rounded bg-primary text-white focus:outline-none"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open categories menu"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-menu"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      </div>
      {/* Side Drawer for Mobile */}
      {drawerOpen && (
        <div className="fixed inset-0 z-40 flex">
          <div className="fixed inset-0 bg-black bg-opacity-40" onClick={() => setDrawerOpen(false)}></div>
          <aside className="relative w-64 bg-white h-full shadow-lg p-6 animate-slideInLeft">
            <button
              className="absolute top-4 right-4 p-2 rounded bg-gray-200 hover:bg-gray-300"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <ul className="flex flex-col gap-2 mt-8">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <a
                    href={`#category-${cat.slug}`}
                    className={`block px-4 py-2 rounded-lg font-semibold transition-colors ${active === cat.slug ? "bg-primary text-white" : "text-gray-800 hover:bg-gray-100"}`}
                    onClick={() => { setActive(cat.slug); setDrawerOpen(false); }}
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      )}
      {/* Desktop/Tablet Nav */}
      <ul className="hidden sm:flex gap-2 w-full overflow-x-auto rounded-lg bg-white p-2 shadow border">
        {categories.map((cat) => (
          <li key={cat.slug}>
            <a
              href={`#category-${cat.slug}`}
              className={`px-5 py-2 rounded-lg font-semibold transition-colors ${active === cat.slug ? "bg-primary text-white" : "text-gray-800 hover:bg-gray-100"}`}
              onClick={() => setActive(cat.slug)}
            >
              {cat.name}
            </a>
          </li>
        ))}
      </ul>
      <style jsx global>{`
        @keyframes slideInLeft {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        .animate-slideInLeft {
          animation: slideInLeft 0.2s ease;
        }
      `}</style>
    </nav>
  );
} 