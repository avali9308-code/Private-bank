import Link from "next/link";
import type { ReactNode } from "react";
import {
  Activity, Archive, Bell, BriefcaseBusiness, ChartNoAxesCombined, FileText,
  FolderLock, LayoutDashboard, MessageSquare, Package, Settings, ShieldCheck,
  Users, WalletCards
} from "lucide-react";

type Area = "client" | "admin";

const clientLinks = [
  { href: "/preview/client", label: "Overview", icon: LayoutDashboard },
  { href: "/preview/client", label: "Accounts", icon: WalletCards },
  { href: "/preview/client", label: "Portfolio", icon: ChartNoAxesCombined },
  { href: "/preview/client", label: "Holdings", icon: BriefcaseBusiness },
  { href: "/preview/client", label: "Transactions", icon: Activity },
  { href: "/preview/client", label: "Documents", icon: FolderLock },
  { href: "/preview/client", label: "Statements", icon: FileText },
  { href: "/preview/client", label: "Notifications", icon: Bell },
  { href: "/preview/client", label: "Messages", icon: MessageSquare },
  { href: "/preview/client", label: "Settings", icon: Settings }
];

const adminLinks = [
  { href: "/preview/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/preview/admin", label: "Clients", icon: Users },
  { href: "/preview/admin", label: "KYC & Risk", icon: ShieldCheck },
  { href: "/preview/admin", label: "Portfolios", icon: ChartNoAxesCombined },
  { href: "/preview/admin", label: "Products", icon: Package },
  { href: "/preview/admin", label: "Reports", icon: FileText },
  { href: "/preview/admin", label: "Documents", icon: FolderLock },
  { href: "/preview/admin", label: "Audit", icon: Archive },
  { href: "/preview/admin", label: "Settings", icon: Settings }
];

export function PreviewShell({ area, children }: { area: Area; children: ReactNode }) {
  const isAdmin = area === "admin";
  const links = isAdmin ? adminLinks : clientLinks;

  return (
    <div className="shell">
      <aside className="sidebar">
        <Link href="/" className="brand" aria-label="Private Banking Platform home">
          <span className="brand-mark">P</span>
          <span>
            <span className="brand-name block">Private Banking</span>
            <span className="brand-caption block">Wealth platform</span>
          </span>
        </Link>
        <div className="nav-label">{isAdmin ? "Operator workspace" : "Client workspace"}</div>
        <nav className="nav-list" aria-label={isAdmin ? "Admin navigation preview" : "Client navigation preview"}>
          {links.map((item, index) => {
            const Icon = item.icon;
            return (
              <Link key={item.label} href={item.href} className={index === 0 ? "nav-link active" : "nav-link"}>
                <Icon size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="sidebar-foot">
          Private information environment<br />
          Preview only · No live records
        </div>
      </aside>
      <div className="main-area">
        <header className="topbar">
          <span className="topbar-title">{isAdmin ? "Operator workspace" : "Client portal"}</span>
          <span className="preview-pill">Design preview · No authentication</span>
        </header>
        <main className="content">{children}</main>
      </div>
    </div>
  );
}
