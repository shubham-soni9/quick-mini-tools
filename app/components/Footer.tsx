export default function Footer() {
  return (
    <footer className="container py-8 text-center text-sm text-secondary mt-auto">
      <div>
        © {new Date().getFullYear()} Tiny Tools. Open source on{' '}
        <a
          href="https://github.com/yourusername/tiny-tools"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          GitHub
        </a>
        .
      </div>
      <div>
        Built with ❤️ for the web. Contributions welcome!
      </div>
    </footer>
  );
} 