export default function HeroSection() {
  return (
    <section className="container flex flex-col items-center justify-center text-center py-12 gap-4">
      <h1 className="text-2xl sm:text-4xl font-bold text-primary">Tiny Tools</h1>
      <p className="text-lg text-secondary max-w-md">
        A growing collection of free, fast, and easy-to-use online tools, converters, calculators, and generators. Organized by category for productivity, AI, finance, and more.
      </p>
      <a href="#tools" className="mt-4 px-6 py-3 bg-primary text-white rounded shadow font-medium text-lg hover:bg-blue-700 transition">Explore Tools</a>
    </section>
  );
} 