"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="shell py-24">
      <h1>This page did not load</h1>
      <p className="mt-4 text-muted">Try again. If it keeps failing, return a little later.</p>
      <button type="button" onClick={reset} className="btn btn-primary mt-8">Try again</button>
    </div>
  );
}
