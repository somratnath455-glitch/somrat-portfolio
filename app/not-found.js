import Link from "next/link";

// Clean 404 page for unknown routes.
export default function NotFound() {
  return (
    <section className="rounded-2xl border border-lineSubtle bg-telemetrySurface p-8 text-center">
      <p className="font-mono text-xs text-cyanPulse">404</p>
      <h1 className="mt-2 text-xl font-semibold text-inkPrimary">Page not found</h1>
      <Link href="/" className="mt-5 inline-block rounded-xl bg-cyanPulse px-4 py-2 text-sm font-medium text-obsidian">
        Back to Home
      </Link>
    </section>
  );
}
