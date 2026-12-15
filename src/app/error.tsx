"use client";

import { secondaryButton } from "./ui/button-styles";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <div role="alert">
      <p>Something went wrong while loading this page.</p>
      <button
        type="button"
        onClick={() => retry()}
        className={`mt-4 ${secondaryButton}`}
      >
        Try again
      </button>
    </div>
  );
}
