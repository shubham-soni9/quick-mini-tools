const tools = [
  {
    name: "JSON to CSV",
    description: "Convert JSON data to CSV format instantly.",
    icon: "/file.svg",
    category: "Converters",
    link: "/tools/json-to-csv",
  },
  {
    name: "Random JSON Generator",
    description: "Generate random JSON data for testing.",
    icon: "/file.svg",
    category: "Generators",
    link: "/tools/random-json-generator",
  },
  {
    name: "Random CSV Generator",
    description: "Create random CSV files for your needs.",
    icon: "/file.svg",
    category: "Generators",
    link: "/tools/random-csv-generator",
  },
  {
    name: "AI Text to Image",
    description: "Generate images from text using AI.",
    icon: "/globe.svg",
    category: "AI Tools",
    link: "/tools/ai-text-to-image",
  },
  {
    name: "Loan Calculator",
    description: "Calculate your loan payments easily.",
    icon: "/file.svg",
    category: "Financial",
    link: "/tools/loan-calculator",
  },
  // Add more tools as needed
];

export default function ToolGrid() {
  return (
    <section id="tools" className="container mb-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {tools.map((tool) => (
          <a
            key={tool.link}
            href={tool.link}
            className="bg-card border rounded shadow p-4 flex flex-col gap-2 hover:border-primary hover:shadow-lg transition"
          >
            <img src={tool.icon} alt="" className="w-8 h-8 mb-2" />
            <h2 className="text-xl font-bold text-primary">{tool.name}</h2>
            <p className="text-secondary text-sm">{tool.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
} 