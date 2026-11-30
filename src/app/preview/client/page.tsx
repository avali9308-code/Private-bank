import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, CalendarDays, FileText, ShieldCheck, Wallet, PieChart, Clock3, ChevronRight } from "lucide-react";
import { PreviewShell } from "@/components/preview-shell";

const shortcuts = [
  { href: "/preview/client/accounts", label: "View accounts", detail: "Account information", icon: Wallet },
  { href: "/preview/client/portfolio", label: "Portfolio", detail: "Valuation and allocation", icon: PieChart },
  { href: "/preview/client/documents", label: "Documents", detail: "Statements and files", icon: FileText },
  { href: "/preview/client/settings", label: "Profile & settings", detail: "Personal information", icon: ShieldCheck }
];

export default function ClientPreviewPage() {
  return (
    <PreviewShell area="client">
      <div className="page-heading">
        <div>
          <div className="eyebrow">Client portal / Overview</div>
          <h1 className="page-title">Your financial overview</h1>
          <p className="page-subtitle">A considered view of your accounts, portfolio information, and private documents.</p>
        </div>
        <span className="data-status"><span className="status-dot" /> Preview environment</span>
      </div>

      <section className="client-welcome panel">
        <div className="welcome-copy">
          <span className="welcome-kicker">PRIVATE CLIENT PORTAL</span>
          <h2>Your wealth, clearly presented.</h2>
          <p>Your personal financial information will be organised here once a secure account and verified records are connected.</p>
        </div>
        <div className="welcome-mark" aria-hidden="true"><span>P</span></div>
      </section>

      <div className="section-heading">
        <div><h2 className="section-title">At a glance</h2><p className="section-caption">Verified figures will appear when available.</p></div>
        <span className="panel-note">Valuation date: Not available</span>
      </div>
      <div className="metric-grid client-metrics">
        <section className="panel metric-card">
          <div className="metric-topline"><span className="metric-label">Total account balances</span><Wallet size={17} /></div>
          <div className="metric-value">—</div><div className="metric-foot">No verified balance data</div>
        </section>
        <section className="panel metric-card">
          <div className="metric-topline"><span className="metric-label">Portfolio valuation</span><PieChart size={17} /></div>
          <div className="metric-value">—</div><div className="metric-foot">No valuation snapshot</div>
        </section>
        <section className="panel metric-card">
          <div className="metric-topline"><span className="metric-label">Investment performance</span><ArrowUpRight size={17} /></div>
          <div className="metric-value">—</div><div className="metric-foot">Historical valuations unavailable</div>
        </section>
      </div>

      <div className="section-heading"><div><h2 className="section-title">Your workspace</h2><p className="section-caption">Quick access to the information you may need.</p></div></div>
      <div className="shortcut-grid">
        {shortcuts.map((item) => {
          const Icon = item.icon;
          return <Link className="shortcut-card panel" href={item.href} key={item.href}>
            <span className="shortcut-icon"><Icon size={18} /></span>
            <span className="shortcut-text"><span className="shortcut-title">{item.label}</span><span className="shortcut-detail">{item.detail}</span></span>
            <ChevronRight size={17} className="shortcut-arrow" />
          </Link>;
        })}
      </div>

      <div className="dashboard-grid client-lower">
        <section className="panel">
          <div className="panel-head"><div><h2 className="panel-title">Portfolio allocation</h2><p className="section-caption">Asset mix by verified market value</p></div><span className="panel-note">Not valued</span></div>
          <div className="allocation-empty">
            <div className="allocation-ring"><span><PieChart size={23} /></span></div>
            <div><h3 className="empty-title">No allocation data yet</h3><p className="empty-copy">Allocation will be displayed after portfolio positions and a dated valuation are available.</p></div>
          </div>
        </section>
        <section className="panel">
          <div className="panel-head"><div><h2 className="panel-title">Recent activity</h2><p className="section-caption">Latest account and service updates</p></div><Clock3 size={17} className="muted-icon" /></div>
          <div className="compact-empty"><CalendarDays size={20} /><span>No recent activity to display</span><small>Activity will appear here when records are available.</small></div>
        </section>
      </div>

      <div className="notice" style={{ marginTop: 18 }}><ShieldCheck size={16} /><span>This is a visual preview only. No live account, identity, portfolio, pricing, or performance data is connected.</span></div>
    </PreviewShell>
  );
}
