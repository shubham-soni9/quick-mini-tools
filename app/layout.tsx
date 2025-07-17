import "./globals.css";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";

export const metadata: Metadata = {
  title: "Quick Mini Tools - Free Online Tools, Converters, Calculators & More",
  description: "A growing collection of free, fast, and easy-to-use online tools, converters, calculators, and generators. Organized by category for productivity, AI, finance, and more.",
  keywords: [
    "tools",
    "online tools",
    "converters",
    "calculators",
    "generators",
    "AI tools",
    "free tools",
    "productivity",
    "finance",
    "json to csv",
    "image generator",
    "random data generator",
  ],
  openGraph: {
    title: "Quick Mini Tools - Free Online Tools, Converters, Calculators & More",
    description:
      "A growing collection of free, fast, and easy-to-use online tools, converters, calculators, and generators. Organized by category for productivity, AI, finance, and more.",
    url: "https://quickminitools.com",
    siteName: "Quick Mini Tools",
    images: [
      {
        url: "/home.svg",
        width: 64,
        height: 64,
        alt: "Quick Mini Tools Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="corporate">
      <head>
        <link rel="icon" href="/home.svg" type="image/svg+xml" />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <GoogleAnalytics />
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1 flex flex-col">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
