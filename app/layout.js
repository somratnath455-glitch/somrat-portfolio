import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AmbientCanvas from "../components/AmbientCanvas";
import CursorGlow from "../components/CursorGlow";
import PageTransition from "../components/PageTransition";
import { siteData } from "../lib/data";

export const metadata = {
  title: `${siteData.name} | Portfolio`,
  description: siteData.tagline
};

// Root shell providing skip link, ambient layers, and shared navigation.
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-obsidian font-sans text-inkPrimary antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-cyanPulse focus:px-3 focus:py-2 focus:text-obsidian"
        >
          Skip to content
        </a>
        <AmbientCanvas />
        <CursorGlow />
        <Navbar />
        <main id="main-content" className="mx-auto max-w-5xl px-4 pt-10">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
