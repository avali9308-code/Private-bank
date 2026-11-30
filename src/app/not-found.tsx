import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="preview-home">
      <section className="preview-card" style={{ width: "min(520px, 100%)" }}>
        <div className="eyebrow">404 · Page not found</div>
        <h1 className="page-title" style={{ marginTop: 12 }}>This page is unavailable.</h1>
        <p className="page-subtitle" style={{ marginTop: 12 }}>The address may be incorrect, or this preview module has not been added yet.</p>
        <Link href="/" className="preview-link" style={{ marginTop: 24, maxWidth: 220 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><ArrowLeft size={15} /> Return to overview</span>
        </Link>
      </section>
    </main>
  );
}
