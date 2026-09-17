"use client";

import { useEffect } from "react";
import { FaTriangleExclamation, FaArrowRotateRight } from "react-icons/fa6";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-100 flex flex-col items-center justify-center text-center px-4 py-20">
      <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-5">
        <FaTriangleExclamation className="text-2xl text-red-500" />
      </div>
      <h2 className="text-lg font-bold text-gray-900 mb-2">
        Something went wrong
      </h2>
      <p className="text-gray-500 text-sm mb-6 max-w-sm">
        We couldn&apos;t load this content. This is usually temporary, please
        try again.
      </p>
      <button
        onClick={() => reset()}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors"
      >
        <FaArrowRotateRight /> Try again
      </button>
    </div>
  );
}
