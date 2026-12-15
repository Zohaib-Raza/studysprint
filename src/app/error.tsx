"use client";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <div role="alert">
      <p>Something went wrong while loading this page.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-3 rounded-md border border-slate-400 bg-white px-4 py-2 font-medium hover:bg-slate-100"
      >
        Try again
      </button>
    </div>
  );
}
