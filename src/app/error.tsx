"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    // Replace with an error tracking service
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center text-center">
      <div>
        <h1 className="text-3xl font-medium tracking-tight">
          Something went wrong
        </h1>
        <Button onClick={() => retry()} className="my-4">
          Try again
        </Button>
      </div>
    </main>
  );
}
