import Link from "next/link";
import { ArrowUpRight, LockKeyhole, ShieldCheck } from "lucide-react";

export default function HomePage() {
  return (
    <main className="preview-home">
      <section className="preview-card">
        <div className="brand" style={{ padding: 0, marginBottom: 34 }}>
          <span className="brand-mark">P</span>
          <span>
            <span className="brand-name block">Private Banking</span>
            <span className="brand-caption block">Wealth management platform</span>
          </span>
        </div>
        <div className="eyebrow">Independent platform · Foundation build</div>
        <h1 className="page-title" style={{ maxWidth: 560, lineHeight: 1.15 }}>
          A considered view of private wealth.
        </h1>
        <p className="page-subtitle" style={{ maxWidth: 560, marginTop: 16 }}>
          A wealth-management information platform concept designed for discreet client servicing and clear portfolio oversight.
        </p>
        <div className="notice" style={{ marginTop: 26 }}>
          <ShieldCheck size={17} />
          <span>This repository is at the UI foundation stage. No database, client records, financial data, authentication, or live banking services are connected.</span>
        </div>
        <div className="preview-links">
          <Link className="preview-link" href="/preview/client">
            <span>Client experience preview</span><ArrowUpRight size={17} />
          </Link>
          <Link className="preview-link" href="/preview/admin">
            <span>Operator experience preview</span><ArrowUpRight size={17} />
          </Link>
        </div>
        <p className="panel-note" style={{ display: "flex", alignItems: "center", gap: 7, marginTop: 24 }}>
          <LockKeyhole size={13} /> Preview routes are public design samples, not protected application pages.
        </p>
      </section>
    </main>
  );
}
