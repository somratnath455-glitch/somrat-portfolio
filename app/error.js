"use client";

// Graceful fallback boundary so runtime errors never leave a blank screen.
export default function ErrorBoundary({ reset }) {
  return (
    <section className="rounded-2xl border border-lineSubtle bg-telemetrySurface p-8 text-center">
      <h1 className="text-xl font-semibold text-inkPrimary">Something interrupted this view</h1>
      <p className="mt-2 text-sm text-inkMuted">The page stayed safe. Try reloading this route.</p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-5 rounded-xl bg-cyanPulse px-4 py-2 text-sm font-medium text-obsidian"
      >
        Retry
      </button>
    </section>
  );
}
