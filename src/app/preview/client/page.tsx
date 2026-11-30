import { CalendarDays, CircleDollarSign, FileClock, ShieldCheck } from "lucide-react";
import { PreviewShell } from "@/components/preview-shell";

export default function ClientPreviewPage() {
  return (
    <PreviewShell area="client">
      <div className="page-heading">
        <div>
          <div className="eyebrow">Client portal / Overview</div>
          <h1 className="page-title">Good afternoon</h1>
          <p className="page-subtitle">A clear view of your financial information, documents, and recent activity.</p>
        </div>
        <span className="panel-note">Valuation date: Not available</span>
      </div>

      <div className="metric-grid">
        <section className="panel metric-card">
          <div className="metric-label">Account balances</div>
          <div className="metric-value">Not available</div>
          <div className="metric-foot">No verified account data connected</div>
        </section>
        <section className="panel metric-card">
          <div className="metric-label">Portfolio value</div>
          <div className="metric-value">Not valued</div>
          <div className="metric-foot">No valuation snapshot available</div>
        </section>
        <section className="panel metric-card">
          <div className="metric-label">Investment performance</div>
          <div className="metric-value">—</div>
          <div className="metric-foot">Performance requires dated valuation history</div>
        </section>
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-head">
            <h2 className="panel-title">Portfolio overview</h2>
            <span className="panel-note">Informational only</span>
          </div>
          <div className="empty-state">
            <span className="empty-icon"><CircleDollarSign size={19} /></span>
            <h3 className="empty-title">No portfolio valuation available</h3>
            <p className="empty-copy">When verified valuation records are connected, this area will show portfolio composition, currency, valuation date, and methodology.</p>
          </div>
        </section>
        <section className="panel">
          <div className="panel-head">
            <h2 className="panel-title">Your information</h2>
            <span className="panel-note">Account status</span>
          </div>
          <div className="panel-body" style={{ display: "grid", gap: 18 }}>
            <div style={{ display: "flex", gap: 11, alignItems: "flex-start" }}>
              <ShieldCheck size={17} color="#6b8575" />
              <div><div className="panel-title">Verification status</div><div className="panel-note" style={{ marginTop: 5 }}>Not connected</div></div>
            </div>
            <div style={{ display: "flex", gap: 11, alignItems: "flex-start" }}>
              <FileClock size={17} color="#6b8575" />
              <div><div className="panel-title">Recent documents</div><div className="panel-note" style={{ marginTop: 5 }}>No documents available</div></div>
            </div>
            <div style={{ display: "flex", gap: 11, alignItems: "flex-start" }}>
              <CalendarDays size={17} color="#6b8575" />
              <div><div className="panel-title">Last account update</div><div className="panel-note" style={{ marginTop: 5 }}>No account data connected</div></div>
            </div>
          </div>
        </section>
      </div>
      <div className="notice" style={{ marginTop: 18 }}>
        <ShieldCheck size={16} />
        <span>All values are intentionally omitted in this preview. The platform will not invent balances, holdings, market prices, or investment returns.</span>
      </div>
    </PreviewShell>
  );
}
