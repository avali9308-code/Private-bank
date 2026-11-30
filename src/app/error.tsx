"use client";

import { AlertCircle } from "lucide-react";

export default function Error({
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="preview-home">
      <section className="preview-card" style={{ width: "min(520px, 100%)" }}>
        <span className="empty-icon"><AlertCircle size={19} /></span>
        <h1 className="page-title" style={{ marginTop: 18, fontSize: 27 }}>We could not load this view.</h1>
        <p className="page-subtitle" style={{ marginTop: 12 }}>Please try again. Sensitive error details are not displayed in the browser.</p>
        <button
          type="button"
          onClick={() => reset()}
          style={{ marginTop: 24, minHeight: 44, border: 0, borderRadius: 8, background: "#1f4938", color: "#fff", padding: "0 18px", cursor: "pointer" }}
        >
          Try again
        </button>
      </section>
    </main>
  );
}
