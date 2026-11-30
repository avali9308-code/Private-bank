"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import {
  Activity, Archive, Bell, Briefcase, TrendingUp, FileText,
  Folder, LayoutDashboard, MessageSquare, Package, Settings, ShieldCheck,
  Users, Wallet, UserRound
} from "lucide-react";

type Area = "client" | "admin";

const clientLinks = [
  { href: "/preview/client", label: "Overview", icon: LayoutDashboard },
  { href: "/preview/client/profile", label: "Profile", icon: UserRound },
  { href: "/preview/client/accounts", label: "Accounts", icon: Wallet },
  { href: "/preview/client/portfolio", label: "Portfolio", icon: TrendingUp },
  { href: "/preview/client/holdings", label: "Holdings", icon: Briefcase },
  { href: "/preview/client/transactions", label: "Transactions", icon: Activity },
  { href: "/preview/client/documents", label: "Documents", icon: Folder },
  { href: "/preview/client/statements", label: "Statements", icon: FileText },
  { href: "/preview/client/notifications", label: "Notifications", icon: Bell },
  { href: "/preview/client/messages", label: "Messages", icon: MessageSquare },
  { href: "/preview/client/settings", label: "Settings", icon: Settings }
];

const adminLinks = [
  { href: "/preview/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/preview/admin/clients", label: "Clients", icon: Users },
  { href: "/preview/admin/kyc-risk", label: "KYC & Risk", icon: ShieldCheck },
  { href: "/preview/admin/portfolios", label: "Portfolios", icon: TrendingUp },
  { href: "/preview/admin/products", label: "Products", icon: Package },
  { href: "/preview/admin/reports", label: "Reports", icon: FileText },
  { href: "/preview/admin/documents", label: "Documents", icon: Folder },
  { href: "/preview/admin/audit", label: "Audit", icon: Archive },
  { href: "/preview/admin/settings", label: "Settings", icon: Settings }
];

export function PreviewShell({ area, children }: { area: Area; children: ReactNode }) {
  const pathname = usePathname();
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
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.label} href={item.href} aria-current={pathname === item.href || (item.href !== `/preview/${area}` && pathname.startsWith(`${item.href}/`)) ? "page" : undefined} className={pathname === item.href || (item.href !== `/preview/${area}` && pathname.startsWith(`${item.href}/`)) ? "nav-link active" : "nav-link"}>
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
