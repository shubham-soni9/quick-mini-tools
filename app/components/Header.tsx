export default function Header() {
  return (
    <div className="sticky top-0 z-50 w-full py-3">
      <header className="container mx-auto rounded-full border border-border bg-card/80 shadow-sm backdrop-blur-sm">
        <div className="flex items-center justify-between px-6 py-2">
          <a href="/" className="flex items-center gap-2">
            <img src="/favicon.ico" alt="Tiny Tools Logo" className="w-8 h-8" />
            <span className="text-xl font-semibold text-foreground hidden sm:inline">
              Tiny Tools
            </span>
          </a>
          <nav className="flex items-center gap-2 text-base">
            <a
              href="/"
              className="px-4 py-2 rounded-full text-secondary hover:text-primary hover:bg-primary/10 transition-colors font-medium"
            >
              Home
            </a>
            <a
              href="#tools"
              className="px-4 py-2 rounded-full text-secondary hover:text-primary hover:bg-primary/10 transition-colors font-medium"
            >
              Categories
            </a>
          </nav>
        </div>
      </header>
    </div>
  );
} 