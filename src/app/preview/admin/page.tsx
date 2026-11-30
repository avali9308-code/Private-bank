import Link from "next/link";
import { ArrowUpRight, Users, ShieldCheck, BriefcaseBusiness, FileText, ClipboardList, FileSearch, Settings2, ChevronRight, Activity } from "lucide-react";
import { PreviewShell } from "@/components/preview-shell";

const workspaces = [
  { href: "/preview/admin/clients", title: "Client directory", description: "Client profiles, groups, and service notes", icon: Users },
  { href: "/preview/admin/kyc-risk", title: "KYC & risk review", description: "Verification evidence and risk assessments", icon: ShieldCheck },
  { href: "/preview/admin/portfolios", title: "Portfolio oversight", description: "Positions, valuations, and history", icon: BriefcaseBusiness },
  { href: "/preview/admin/products", title: "Product catalogue", description: "Funds, equities, bonds, and deposits", icon: ClipboardList },
  { href: "/preview/admin/documents", title: "Document oversight", description: "Classification and retention status", icon: FileSearch },
  { href: "/preview/admin/reports", title: "Reports", description: "Statements and management reporting", icon: FileText },
  { href: "/preview/admin/audit", title: "Audit trail", description: "Security events and operator activity", icon: Activity },
  { href: "/preview/admin/settings", title: "System settings", description: "Access, security, and platform controls", icon: Settings2 }
];

export default function AdminPreviewPage() {
  return (
    <PreviewShell area="admin">
      <div className="page-heading">
        <div>
          <div className="eyebrow">Operator workspace / Overview</div>
          <h1 className="page-title">Platform overview</h1>
          <p className="page-subtitle">A central workspace for client servicing, review workflows, and platform oversight.</p>
        </div>
        <span className="data-status"><span className="status-dot" /> Design preview</span>
      </div>

      <section className="admin-welcome panel">
        <div><span className="welcome-kicker">PRIVATE OPERATOR CONSOLE</span><h2>Good governance starts with clarity.</h2><p>Review the platform structure and workflow areas. Live operational records are not connected.</p></div>
        <div className="admin-welcome-icon"><Activity size={28} /></div>
      </section>

      <div className="section-heading"><div><h2 className="section-title">Platform snapshot</h2><p className="section-caption">Live figures will remain unavailable until an approved data source is connected.</p></div></div>
      <div className="metric-grid admin-metrics">
        <section className="panel metric-card"><div className="metric-topline"><span className="metric-label">Client records</span><Users size={17} /></div><div className="metric-value">—</div><div className="metric-foot">No client directory connected</div></section>
        <section className="panel metric-card"><div className="metric-topline"><span className="metric-label">KYC reviews</span><ShieldCheck size={17} /></div><div className="metric-value">—</div><div className="metric-foot">No review queue connected</div></section>
        <section className="panel metric-card"><div className="metric-topline"><span className="metric-label">Portfolio valuations</span><ArrowUpRight size={17} /></div><div className="metric-value">—</div><div className="metric-foot">No valuation records connected</div></section>
      </div>

      <div className="section-heading"><div><h2 className="section-title">Management areas</h2><p className="section-caption">Navigate to each workspace preview.</p></div><span className="panel-note">8 management workspaces</span></div>
      <div className="admin-workspace-grid">
        {workspaces.map((item) => { const Icon = item.icon; return <Link href={item.href} className="admin-workspace-card panel" key={item.href}>
          <span className="workspace-icon"><Icon size={19} /></span><span className="workspace-copy"><span className="workspace-title">{item.title}</span><span className="workspace-description">{item.description}</span></span><ChevronRight size={17} className="shortcut-arrow" />
        </Link>; })}
      </div>

      <div className="dashboard-grid admin-lower">
        <section className="panel"><div className="panel-head"><div><h2 className="panel-title">Review activity</h2><p className="section-caption">KYC, document, and client service workflow</p></div><ClipboardList size={17} className="muted-icon" /></div><div className="compact-empty"><ShieldCheck size={20} /><span>No review items available</span><small>Review queues will appear after the platform is connected to authorised records.</small></div></section>
        <section className="panel"><div className="panel-head"><div><h2 className="panel-title">System status</h2><p className="section-caption">Preview build information</p></div><Settings2 size={17} className="muted-icon" /></div><div className="status-list"><div><span>Interface</span><span className="status-value status-ready">Preview available</span></div><div><span>Authentication</span><span className="status-value">Not implemented</span></div><div><span>Database</span><span className="status-value">Not connected</span></div><div><span>Protected actions</span><span className="status-value">Disabled</span></div></div></section>
      </div>
      <div className="notice" style={{ marginTop: 18 }}><ShieldCheck size={16} /><span>This console is a public design preview. It does not authenticate an operator, access client records, approve KYC, or perform administrative actions.</span></div>
    </PreviewShell>
  );
}
