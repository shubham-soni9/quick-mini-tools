export default function Header() {
  return (
    <header className="w-full bg-card border-b shadow-sm sticky top-0 z-50">
      <div className="container flex items-center justify-between py-4">
        <a href="/" className="flex items-center gap-2 text-xl font-bold text-primary">
          <img src="/favicon.ico" alt="Tiny Tools Logo" className="w-8 h-8" />
          Tiny Tools
        </a>
        <nav className="flex gap-4 text-sm">
          <a href="/" className="text-secondary hover:text-primary transition">Home</a>
          <a href="#tools" className="text-secondary hover:text-primary transition">Categories</a>
          <a href="https://github.com/yourusername/tiny-tools" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary transition">GitHub</a>
        </nav>
      </div>
    </header>
  );
} 