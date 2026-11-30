"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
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
  const primaryHrefs = isAdmin ? ["/preview/admin", "/preview/admin/clients", "/preview/admin/kyc-risk", "/preview/admin/portfolios"] : ["/preview/client", "/preview/client/accounts", "/preview/client/portfolio", "/preview/client/documents"];
  const primaryLinks = links.filter((item) => primaryHrefs.includes(item.href));
  const secondaryLinks = links.filter((item) => !primaryHrefs.includes(item.href));
  const [moreOpen, setMoreOpen] = useState(false);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const moreMenuRef = useRef<HTMLDivElement>(null);
  const closeMore = () => {
    setMoreOpen(false);
    moreButtonRef.current?.focus();
  };
  useEffect(() => {
    if (!moreOpen) return;
    moreMenuRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMore();
        return;
      }
      if (event.key !== "Tab") return;
      const menu = moreMenuRef.current;
      if (!menu) return;
      const focusable = Array.from(menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (!menu.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [moreOpen]);
  useEffect(() => {
    setMoreOpen(false);
  }, [pathname]);
  const isSecondaryActive = secondaryLinks.some((item) => pathname === item.href || pathname.startsWith(item.href + "/"));

  return (
    <div className="shell">
      <a className="skip-link" href="#main-content">Skip to main content</a>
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
              <Link key={item.label} href={item.href} title={item.label} aria-current={pathname === item.href || (item.href !== `/preview/${area}` && pathname.startsWith(`${item.href}/`)) ? "page" : undefined} className={pathname === item.href || (item.href !== `/preview/${area}` && pathname.startsWith(`${item.href}/`)) ? "nav-link active" : "nav-link"}>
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
        <nav className="mobile-primary-nav" aria-label={isAdmin ? "Primary operator navigation" : "Primary client navigation"}>
          {primaryLinks.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || (item.href !== "/preview/admin" && item.href !== "/preview/client" && pathname.startsWith(item.href + "/"));
            return <Link key={item.href} href={item.href} className={active ? "mobile-nav-link active" : "mobile-nav-link"} aria-current={active ? "page" : undefined}>
              <Icon size={18} strokeWidth={1.8} aria-hidden="true" /><span>{item.label === "Overview" ? "Home" : item.label}</span>
            </Link>;
          })}
          <button ref={moreButtonRef} type="button" className={moreOpen || isSecondaryActive ? "mobile-nav-link active" : "mobile-nav-link"} aria-haspopup="dialog" aria-expanded={moreOpen} aria-controls="mobile-more-menu" onClick={() => setMoreOpen((open) => !open)}>
            <span className="mobile-more-icon">•••</span><span>More</span>
          </button>
        </nav>
        {moreOpen && <button type="button" className="mobile-more-backdrop" aria-label="Close navigation menu" tabIndex={-1} onClick={closeMore} />}
        {moreOpen && <div ref={moreMenuRef} id="mobile-more-menu" className="mobile-more-menu" role="dialog" aria-modal="true" aria-labelledby="mobile-more-heading">
          <div className="mobile-more-heading"><span id="mobile-more-heading">{isAdmin ? "Management" : "Your account"}</span><button type="button" onClick={closeMore} aria-label="Close menu">×</button></div>
          <div className="mobile-more-grid">
            {secondaryLinks.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return <Link key={item.href} href={item.href} className={active ? "mobile-more-link active" : "mobile-more-link"} aria-current={active ? "page" : undefined} onClick={closeMore}>
                <Icon size={18} aria-hidden="true" /><span>{item.label}</span>
              </Link>;
            })}
          </div>
        </div>}
        <header className="topbar">
          <span className="topbar-title">{isAdmin ? "Operator workspace" : "Client portal"}</span>
          <span className="preview-pill">Design preview · No authentication</span>
        </header>
        <main id="main-content" className="content" tabIndex={-1}>{children}</main>
      </div>
    </div>
  );
}
