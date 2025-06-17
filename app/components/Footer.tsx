export default function Footer() {
  return (
    <footer className="container py-8 text-center text-sm text-secondary mt-auto">
      <div>
        © {new Date().getFullYear()} Tiny Tools. All rights reserved.
      </div>
      <div className="mb-5">
        Built with ❤️ for the web.
      </div>
    </footer>
  );
} 