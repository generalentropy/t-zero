"use client";

import "./globals.css";

/** Replaces the root layout when the layout itself fails. */
export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <title>Something went wrong</title>
        <main className="flex min-h-screen items-center justify-center text-center">
          <div>
            <h1 className="text-3xl font-medium tracking-tight">
              Something went wrong
            </h1>
            <button onClick={() => retry()} className="my-4 underline">
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
