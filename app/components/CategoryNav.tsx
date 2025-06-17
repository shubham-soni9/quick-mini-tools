const categories = [
  { name: "All", slug: "all" },
  { name: "AI Tools", slug: "ai" },
  { name: "Calculators", slug: "calculators" },
  { name: "Financial", slug: "financial" },
  { name: "Converters", slug: "converters" },
  { name: "Generators", slug: "generators" },
  // Add more categories as needed
];

export default function CategoryNav() {
  // Placeholder: no active state yet
  return (
    <nav className="container mt-8 mb-8 overflow-x-auto">
      <ul className="flex gap-4 w-full">
        {categories.map((cat) => (
          <li key={cat.slug}>
            <a
              href={`#category-${cat.slug}`}
              className="px-4 py-2 rounded bg-card border shadow text-secondary hover:text-primary hover:border-primary transition whitespace-nowrap"
            >
              {cat.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
} 