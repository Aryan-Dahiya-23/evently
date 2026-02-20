"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const handleRetry = () => {
    reset();
    window.location.reload();
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white">
      <div className="pointer-events-none absolute -left-24 top-12 h-64 w-64 rounded-full bg-red-300/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-64 w-64 rounded-full bg-primary-500/10 blur-3xl" />

      <div className="wrapper flex min-h-[70vh] items-center justify-center py-12">
        <div className="w-full max-w-2xl rounded-3xl border border-red-100 bg-white/90 p-8 text-center shadow-sm backdrop-blur-sm md:p-12">
          <p className="p-medium-14 inline-flex rounded-full border border-red-200 bg-red-50 px-4 py-1.5 text-red-700">
            Error 500
          </p>
          <h1 className="h2-bold mt-4">Something went wrong</h1>
          <p className="p-regular-18 mx-auto mt-3 max-w-xl text-gray-600">
            We couldn&apos;t load this page right now. You can retry or go back to the homepage.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button className="button w-full sm:w-auto" onClick={handleRetry}>
              Try Again
            </Button>
            <Button asChild variant="outline" className="button w-full sm:w-auto">
              <a href="/">Go Home</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
