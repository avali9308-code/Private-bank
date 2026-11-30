import { ClipboardCheck, FileSearch, ShieldAlert, Users } from "lucide-react";
import { PreviewShell } from "@/components/preview-shell";

export default function AdminPreviewPage() {
  return (
    <PreviewShell area="admin">
      <div className="page-heading">
        <div>
          <div className="eyebrow">Operator workspace / Overview</div>
          <h1 className="page-title">Platform overview</h1>
          <p className="page-subtitle">A controlled view of client servicing, review queues, and platform operations.</p>
        </div>
        <span className="panel-note">Operational data: Not connected</span>
      </div>

      <div className="metric-grid">
        <section className="panel metric-card">
          <div className="metric-label">Client records</div>
          <div className="metric-value">Unavailable</div>
          <div className="metric-foot">Database not provisioned</div>
        </section>
        <section className="panel metric-card">
          <div className="metric-label">KYC reviews pending</div>
          <div className="metric-value">Unavailable</div>
          <div className="metric-foot">No review queue connected</div>
        </section>
        <section className="panel metric-card">
          <div className="metric-label">Portfolio valuations</div>
          <div className="metric-value">Unavailable</div>
          <div className="metric-foot">No valuation records connected</div>
        </section>
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-head">
            <h2 className="panel-title">Operational work queues</h2>
            <span className="panel-note">No live records</span>
          </div>
          <div className="empty-state">
            <span className="empty-icon"><ClipboardCheck size={19} /></span>
            <h3 className="empty-title">No operational queue connected</h3>
            <p className="empty-copy">Client onboarding, KYC review, document review, and report workflows will appear here after authentication and the isolated database are implemented.</p>
          </div>
        </section>
        <section className="panel">
          <div className="panel-head">
            <h2 className="panel-title">Platform controls</h2>
            <span className="panel-note">Design preview</span>
          </div>
          <div className="panel-body" style={{ display: "grid", gap: 18 }}>
            <div style={{ display: "flex", gap: 11, alignItems: "flex-start" }}>
              <Users size={17} color="#6b8575" />
              <div><div className="panel-title">Client management</div><div className="panel-note" style={{ marginTop: 5 }}>Not connected</div></div>
            </div>
            <div style={{ display: "flex", gap: 11, alignItems: "flex-start" }}>
              <FileSearch size={17} color="#6b8575" />
              <div><div className="panel-title">Document oversight</div><div className="panel-note" style={{ marginTop: 5 }}>Not connected</div></div>
            </div>
            <div style={{ display: "flex", gap: 11, alignItems: "flex-start" }}>
              <ShieldAlert size={17} color="#6b8575" />
              <div><div className="panel-title">Security and audit</div><div className="panel-note" style={{ marginTop: 5 }}>Not connected</div></div>
            </div>
          </div>
        </section>
      </div>
      <div className="notice" style={{ marginTop: 18 }}>
        <ShieldAlert size={16} />
        <span>This operator preview does not authenticate users or perform administrative actions. All protected operations remain unimplemented.</span>
      </div>
    </PreviewShell>
  );
}
