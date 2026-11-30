import { notFound } from "next/navigation";
import { FileSearch, ShieldCheck } from "lucide-react";
import { PreviewShell } from "@/components/preview-shell";

const clientModules: Record<string, { title: string; description: string }> = {
  accounts: { title: "Accounts", description: "Account metadata and verified balances, when an approved source is connected." },
  portfolio: { title: "Portfolio", description: "Portfolio valuation, allocation, currency, and methodology." },
  holdings: { title: "Holdings", description: "Recorded positions with valuation timestamps and source details." },
  transactions: { title: "Transactions", description: "A read-only history of recorded portfolio activity." },
  documents: { title: "Documents", description: "Privately stored client documents and authorized access." },
  statements: { title: "Statements", description: "Issued or uploaded account and portfolio statements." },
  notifications: { title: "Notifications", description: "Important account and service updates." },
  messages: { title: "Messages", description: "Private conversations available to authorized members." },
  settings: { title: "Settings", description: "Profile preferences and account security controls." }
};

const adminModules: Record<string, { title: string; description: string }> = {
  clients: { title: "Client management", description: "Client directory, profiles, groups, and private operator notes." },
  "kyc-risk": { title: "KYC & Risk", description: "Evidence review, decision history, and versioned risk profiles." },
  portfolios: { title: "Portfolio oversight", description: "Portfolio records, positions, valuation snapshots, and history." },
  products: { title: "Product catalogue", description: "Product definitions, terms, classification, and version history." },
  reports: { title: "Reports", description: "Controlled report generation and authorized private exports." },
  documents: { title: "Document oversight", description: "Private document metadata, classification, and retention." },
  audit: { title: "Audit explorer", description: "Read-only, append-only security and operational events." },
  settings: { title: "System settings", description: "Non-secret operational configuration and platform controls." }
};

export default async function PreviewModulePage({
  params
}: {
  params: Promise<{ area: string; section: string }>;
}) {
  const { area, section } = await params;
  const modules = area === "client" ? clientModules : area === "admin" ? adminModules : null;
  if (!modules || !modules[section]) notFound();
  const module = modules[section];

  return (
    <PreviewShell area={area as "client" | "admin"}>
      <div className="page-heading">
        <div>
          <div className="eyebrow">{area === "admin" ? "Operator workspace" : "Client portal"} / Module preview</div>
          <h1 className="page-title">{module.title}</h1>
          <p className="page-subtitle">{module.description}</p>
        </div>
      </div>
      <section className="panel">
        <div className="empty-state">
          <span className="empty-icon">{area === "admin" ? <ShieldCheck size={19} /> : <FileSearch size={19} />}</span>
          <h2 className="empty-title">Module foundation only</h2>
          <p className="empty-copy">This module has not been connected to authentication, a database, or live records. Its data model, access policy, and interactions will be implemented and tested before it is used operationally.</p>
        </div>
      </section>
    </PreviewShell>
  );
}
