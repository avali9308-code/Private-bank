import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Search, FileSearch, ShieldCheck, ClipboardList, CalendarClock, Filter, Download, CircleHelp } from "lucide-react";
import { PreviewShell } from "@/components/preview-shell";

type ModuleConfig = { title: string; description: string; intro: string; columns: string[]; actions: string[]; emptyTitle: string; emptyCopy: string };

const clientModules: Record<string, ModuleConfig> = {
  profile: { title: "Personal profile", description: "Personal details, contact preferences, and identity information.", intro: "Profile information", columns: ["Information", "Current value", "Last verified", "Status"], actions: ["Personal details", "Contact preferences"], emptyTitle: "Profile information is not connected", emptyCopy: "Personal details will appear here after a secure client account is established. No identity or contact information is shown in this preview." },
  accounts: { title: "Accounts", description: "Account information and verified balance reporting.", intro: "Account directory", columns: ["Account", "Type", "Currency", "Status", "Available balance"], actions: ["Account overview", "Balance history"], emptyTitle: "No account records available", emptyCopy: "Account details and balances will appear here after verified account information is securely connected." },
  portfolio: { title: "Portfolio", description: "Portfolio valuation, allocation, currency, and methodology.", intro: "Portfolio summary", columns: ["Portfolio", "Base currency", "Valuation date", "Market value", "Status"], actions: ["Allocation", "Valuation history"], emptyTitle: "No portfolio valuation available", emptyCopy: "Portfolio values will only be shown with a dated valuation, source, currency, and methodology." },
  holdings: { title: "Holdings", description: "Recorded investment positions and valuation details.", intro: "Position register", columns: ["Investment", "Asset class", "Quantity", "Market value", "Price date"], actions: ["By asset class", "By currency"], emptyTitle: "No holdings recorded", emptyCopy: "Positions will be listed when verified portfolio records are available. No sample holdings are being displayed." },
  transactions: { title: "Transactions", description: "A read-only history of recorded portfolio activity.", intro: "Transaction history", columns: ["Date", "Description", "Type", "Currency", "Amount", "Status"], actions: ["All activity", "Adjustments"], emptyTitle: "No transaction history", emptyCopy: "Recorded activity will appear here as a read-only history. Corrections will retain their audit trail." },
  documents: { title: "Documents", description: "Privately stored client documents and authorised access.", intro: "Document library", columns: ["Document", "Category", "Date added", "File type", "Status"], actions: ["All documents", "Statements"], emptyTitle: "No documents available", emptyCopy: "Private documents will appear here after secure storage and access controls are implemented." },
  statements: { title: "Statements", description: "Issued account and portfolio statements.", intro: "Statement archive", columns: ["Statement", "Period", "Account / portfolio", "Generated", "Status"], actions: ["Account statements", "Portfolio reports"], emptyTitle: "No statements issued", emptyCopy: "Statements will be listed here after an authorised statement source is connected." },
  notifications: { title: "Notifications", description: "Important account and service updates.", intro: "Notification centre", columns: ["Subject", "Category", "Received", "Status"], actions: ["All notifications", "Unread"], emptyTitle: "You are all caught up", emptyCopy: "There are no notifications in this preview. Important service updates will appear here." },
  messages: { title: "Messages", description: "Private conversations with the platform operator.", intro: "Your conversations", columns: ["Subject", "Last update", "Participants", "Status"], actions: ["All conversations", "Open"], emptyTitle: "No conversations yet", emptyCopy: "Secure conversations will be available after authentication and private messaging are implemented." },
  settings: { title: "Settings", description: "Profile preferences and account security controls.", intro: "Personal settings", columns: ["Preference", "Current setting", "Description"], actions: ["Profile", "Security"], emptyTitle: "Settings are not connected", emptyCopy: "Profile changes and security controls are disabled in this design preview." }
};

const adminModules: Record<string, ModuleConfig> = {
  clients: { title: "Client management", description: "Client directory, profiles, groups, and private operator notes.", intro: "Client directory", columns: ["Client", "Reference", "Segment", "KYC status", "Relationship status", "Updated"], actions: ["All clients", "Groups"], emptyTitle: "No client records", emptyCopy: "The directory is empty because no client database is connected. No sample identities or personal information are shown." },
  "kyc-risk": { title: "KYC & Risk", description: "Verification evidence, review history, and versioned risk profiles.", intro: "Review workspace", columns: ["Client reference", "Review type", "Submitted", "Risk level", "Review status"], actions: ["KYC reviews", "Risk assessments"], emptyTitle: "No reviews in queue", emptyCopy: "KYC evidence and risk assessments will appear here only after authorised records and secure document access are implemented." },
  portfolios: { title: "Portfolio oversight", description: "Portfolio records, positions, valuation snapshots, and history.", intro: "Portfolio register", columns: ["Portfolio", "Client reference", "Base currency", "Valuation date", "Status"], actions: ["Portfolios", "Valuation history"], emptyTitle: "No portfolio records", emptyCopy: "Portfolio oversight will show verified records and valuation timestamps. No illustrative financial figures are used." },
  products: { title: "Product catalogue", description: "Product definitions, terms, classification, and version history.", intro: "Product catalogue", columns: ["Product", "Category", "Issuer", "Currency", "Risk level", "Status"], actions: ["All products", "Categories"], emptyTitle: "Catalogue not populated", emptyCopy: "Product information can be added after product governance and approval workflows are implemented." },
  reports: { title: "Reports", description: "Controlled report generation and authorised private exports.", intro: "Report library", columns: ["Report", "Type", "Period", "Generated", "Status"], actions: ["All reports", "Scheduled"], emptyTitle: "No reports generated", emptyCopy: "Reports and exports are unavailable in this preview. No files can be generated or downloaded." },
  documents: { title: "Document oversight", description: "Private document metadata, classification, and retention.", intro: "Document register", columns: ["Document reference", "Classification", "Owner reference", "Scan status", "Added"], actions: ["All documents", "Quarantined"], emptyTitle: "No document records", emptyCopy: "Document metadata will be visible after private storage, malware scanning, and access controls are implemented." },
  audit: { title: "Audit explorer", description: "Read-only review of append-only security and operational events.", intro: "Audit event log", columns: ["Timestamp", "Actor", "Action", "Target", "Outcome", "Reference"], actions: ["All events", "Denied actions"], emptyTitle: "No audit events available", emptyCopy: "Audit events are not generated in this preview. The production audit log will be append-only and access-controlled." },
  settings: { title: "System settings", description: "Non-secret operational configuration and platform controls.", intro: "Platform configuration", columns: ["Setting", "Category", "Last updated", "Status"], actions: ["General", "Security"], emptyTitle: "System configuration is not connected", emptyCopy: "No settings are editable in this preview. Secrets and credentials will never be displayed in this workspace." }
};

export default async function PreviewModulePage({ params }: { params: Promise<{ area: string; section: string }> }) {
  const { area, section } = await params;
  const modules = area === "client" ? clientModules : area === "admin" ? adminModules : null;
  if (!modules || !modules[section]) notFound();
  const moduleConfig = modules[section];
  const backHref = area === "admin" ? "/preview/admin" : "/preview/client";

  return <PreviewShell area={area as "client" | "admin"}>
    <div className="module-breadcrumb"><Link href={backHref}><ArrowLeft size={14} /> Overview</Link><span>/</span><span>{moduleConfig.title}</span></div>
    <div className="page-heading module-heading"><div><div className="eyebrow">{area === "admin" ? "Operator workspace" : "Client portal"} / {moduleConfig.title}</div><h1 className="page-title">{moduleConfig.title}</h1><p className="page-subtitle">{moduleConfig.description}</p></div><span className="data-status"><span className="status-dot" /> Preview only</span></div>

    <div className="module-summary-grid">
      <section className="panel module-summary"><span className="summary-icon"><ClipboardList size={17} /></span><span className="summary-label">Records available</span><span className="summary-value">—</span><span className="summary-foot">No connected data source</span></section>
      <section className="panel module-summary"><span className="summary-icon"><CalendarClock size={17} /></span><span className="summary-label">Last updated</span><span className="summary-value summary-date">Not available</span><span className="summary-foot">No live update timestamp</span></section>
      <section className="panel module-summary"><span className="summary-icon"><ShieldCheck size={17} /></span><span className="summary-label">Access mode</span><span className="summary-value summary-date">Preview</span><span className="summary-foot">No protected actions</span></section>
    </div>

    {area === "client" && section === "profile" && <section className="profile-preview-grid" aria-label="Profile sections">
      <div className="panel profile-preview-card"><div className="profile-card-heading"><span className="summary-icon"><ClipboardList size={17} /></span><div><h2>Personal information</h2><p>Identity and personal details</p></div></div><dl><div><dt>Full name</dt><dd>Not provided</dd></div><div><dt>Date of birth</dt><dd>Not provided</dd></div><div><dt>Country of residence</dt><dd>Not provided</dd></div></dl></div>
      <div className="panel profile-preview-card"><div className="profile-card-heading"><span className="summary-icon"><FileSearch size={17} /></span><div><h2>Contact details</h2><p>Verified communication channels</p></div></div><dl><div><dt>Email address</dt><dd>Not connected</dd></div><div><dt>Phone number</dt><dd>Not connected</dd></div><div><dt>Preferred contact</dt><dd>Not set</dd></div></dl></div>
      <div className="panel profile-preview-card"><div className="profile-card-heading"><span className="summary-icon"><ShieldCheck size={17} /></span><div><h2>Account security</h2><p>Authentication and protection</p></div></div><dl><div><dt>Sign-in security</dt><dd>Not configured</dd></div><div><dt>Multi-factor authentication</dt><dd>Not configured</dd></div><div><dt>Active sessions</dt><dd>Not available</dd></div></dl></div>
      <div className="panel profile-preview-card"><div className="profile-card-heading"><span className="summary-icon"><CalendarClock size={17} /></span><div><h2>Preferences</h2><p>Display and communication preferences</p></div></div><dl><div><dt>Preferred language</dt><dd>Not set</dd></div><div><dt>Time zone</dt><dd>Not set</dd></div><div><dt>Notifications</dt><dd>Not configured</dd></div></dl></div>
      <p className="profile-preview-note"><ShieldCheck size={15} /> Profile values and security controls are intentionally unavailable in this public design preview.</p>
    </section>}

    {area === "admin" && section === "clients" && <section className="admin-directory-workspace">
      <div className="admin-workspace-metrics">
        <div className="panel admin-workspace-metric"><span className="summary-label">Total clients</span><span className="summary-value">—</span><span className="summary-foot">No client records connected</span></div>
        <div className="panel admin-workspace-metric"><span className="summary-label">Active relationships</span><span className="summary-value">—</span><span className="summary-foot">No relationship status data</span></div>
        <div className="panel admin-workspace-metric"><span className="summary-label">KYC pending</span><span className="summary-value">—</span><span className="summary-foot">No verification queue</span></div>
        <div className="panel admin-workspace-metric"><span className="summary-label">Needs attention</span><span className="summary-value">—</span><span className="summary-foot">No review flags available</span></div>
      </div>
      <section className="panel module-table-panel">
        <div className="panel-head module-table-head"><div><h2 className="panel-title">Client directory</h2><p className="section-caption">A central register for client identity references and relationship status.</p></div><span className="panel-note">0 clients</span></div>
        <div className="module-toolbar"><label className="module-search"><Search size={15} /><input aria-label="Search client directory" placeholder="Search by client name or reference" disabled /></label><div className="module-toolbar-actions"><button className="module-filter" type="button" disabled><Filter size={14} /> Filters</button><button className="module-filter" type="button" disabled><Download size={14} /> Export</button></div></div>
        <div className="directory-filter-row" aria-label="Client directory views"><span className="directory-filter active">All clients</span><span className="directory-filter">Individual</span><span className="directory-filter">Corporate</span><span className="directory-filter">Archived</span></div>
        <div className="table-scroll"><table className="data-table"><thead><tr>{["Client", "Client reference", "Segment", "KYC status", "Relationship", "Last updated"].map((column) => <th key={column}>{column}</th>)}</tr></thead></table></div>
        <div className="module-empty"><span className="empty-icon"><FileSearch size={19} /></span><h2 className="empty-title">No client records yet</h2><p className="empty-copy">The directory is empty because this project has no database connected. Client identities, notes, and relationship details are not fabricated for the preview.</p><span className="empty-state-label">0 client records</span></div>
      </section>
      <div className="panel directory-guidance"><span className="info-card-icon"><ShieldCheck size={17} /></span><div><h3>Client data access</h3><p>In a production environment, client records must be scoped by server-verified operator permissions. Client ownership and private notes must never rely on browser-supplied identifiers.</p></div></div>
    </section>}

    {area === "admin" && section === "kyc-risk" && <section className="admin-kyc-workspace">
      <div className="admin-workspace-metrics">
        <div className="panel admin-workspace-metric"><span className="summary-label">Awaiting review</span><span className="summary-value">—</span><span className="summary-foot">No pending submissions</span></div>
        <div className="panel admin-workspace-metric"><span className="summary-label">Approved</span><span className="summary-value">—</span><span className="summary-foot">No review history connected</span></div>
        <div className="panel admin-workspace-metric"><span className="summary-label">Rejected</span><span className="summary-value">—</span><span className="summary-foot">No decision records connected</span></div>
        <div className="panel admin-workspace-metric"><span className="summary-label">Risk assessments due</span><span className="summary-value">—</span><span className="summary-foot">No risk profiles connected</span></div>
      </div>
      <section className="panel module-table-panel">
        <div className="panel-head module-table-head"><div><h2 className="panel-title">Verification review queue</h2><p className="section-caption">Review identity evidence, record decisions, and retain a complete review history.</p></div><span className="panel-note">0 submissions</span></div>
        <div className="kyc-queue-tabs" aria-label="KYC review status views"><span className="kyc-queue-tab active">Pending <span>—</span></span><span className="kyc-queue-tab">Approved <span>—</span></span><span className="kyc-queue-tab">Rejected <span>—</span></span></div>
        <div className="module-toolbar"><label className="module-search"><Search size={15} /><input aria-label="Search KYC reviews" placeholder="Search client reference" disabled /></label><div className="module-toolbar-actions"><button className="module-filter" type="button" disabled><Filter size={14} /> Review filters</button></div></div>
        <div className="table-scroll"><table className="data-table"><thead><tr>{["Client reference", "Verification type", "Submitted", "Risk level", "Assigned reviewer", "Review status"].map((column) => <th key={column}>{column}</th>)}</tr></thead></table></div>
        <div className="module-empty"><span className="empty-icon"><ShieldCheck size={19} /></span><h2 className="empty-title">No verification reviews waiting</h2><p className="empty-copy">No KYC records are connected to this preview. Identity evidence, risk ratings, and review decisions will only appear from authorised records.</p><span className="empty-state-label">No review actions available</span></div>
      </section>
      <div className="kyc-policy-grid">
        <div className="panel directory-guidance"><span className="info-card-icon"><ShieldCheck size={17} /></span><div><h3>Evidence handling</h3><p>Identity documents belong in private storage. Access must be checked server-side and temporary download links issued only after authorisation.</p></div></div>
        <div className="panel directory-guidance"><span className="info-card-icon"><ClipboardList size={17} /></span><div><h3>Review history</h3><p>Approval, rejection, and risk changes should create dated review events. Previous decisions must remain available for audit.</p></div></div>
      </div>
    </section>}

    {area === "admin" && section === "portfolios" && <section className="admin-special-workspace">
      <div className="admin-workspace-metrics">
        <div className="panel admin-workspace-metric"><span className="summary-label">Portfolios monitored</span><span className="summary-value">—</span><span className="summary-foot">No portfolio records connected</span></div>
        <div className="panel admin-workspace-metric"><span className="summary-label">Total valuation</span><span className="summary-value">—</span><span className="summary-foot">No verified valuation snapshots</span></div>
        <div className="panel admin-workspace-metric"><span className="summary-label">Valuations due</span><span className="summary-value">—</span><span className="summary-foot">No valuation schedule</span></div>
        <div className="panel admin-workspace-metric"><span className="summary-label">Currencies</span><span className="summary-value">—</span><span className="summary-foot">No portfolio currency data</span></div>
      </div>
      <div className="admin-portfolio-layout">
        <section className="panel admin-special-panel"><div className="panel-head module-table-head"><div><h2 className="panel-title">Portfolio register</h2><p className="section-caption">Client-linked portfolios and their latest verified valuation snapshots.</p></div><span className="panel-note">0 portfolios</span></div><div className="table-scroll"><table className="data-table"><thead><tr>{["Portfolio reference","Client reference","Base currency","Valuation date","Method","Status"].map(x=><th key={x}>{x}</th>)}</tr></thead></table></div><div className="module-empty"><span className="empty-icon"><ClipboardList size={19}/></span><h2 className="empty-title">No portfolios to monitor</h2><p className="empty-copy">Portfolio records and positions will appear only after verified source data is connected. No balances or performance figures are simulated.</p></div></section>
        <div className="admin-portfolio-side"><section className="panel admin-special-panel"><h2 className="panel-title">Allocation overview</h2><p className="section-caption">Asset-class distribution based on a dated portfolio snapshot.</p><div className="allocation-empty"><span className="allocation-ring"></span><span>No allocation data</span><small>Awaiting verified holdings</small></div></section><section className="panel admin-special-panel"><h2 className="panel-title">Valuation controls</h2><ul className="control-list"><li><span>Valuation timestamp</span><em>Not available</em></li><li><span>Pricing source</span><em>Not connected</em></li><li><span>Base currency</span><em>Not available</em></li><li><span>Methodology</span><em>Not recorded</em></li></ul></section></div>
      </div>
    </section>}

    {area === "admin" && section === "products" && <section className="admin-special-workspace">
      <div className="admin-workspace-metrics">
        <div className="panel admin-workspace-metric"><span className="summary-label">Catalogue products</span><span className="summary-value">—</span><span className="summary-foot">No product records</span></div>
        <div className="panel admin-workspace-metric"><span className="summary-label">Published</span><span className="summary-value">—</span><span className="summary-foot">No approved versions</span></div>
        <div className="panel admin-workspace-metric"><span className="summary-label">Under review</span><span className="summary-value">—</span><span className="summary-foot">No governance queue</span></div>
        <div className="panel admin-workspace-metric"><span className="summary-label">Categories</span><span className="summary-value">—</span><span className="summary-foot">No catalogue taxonomy</span></div>
      </div>
      <section className="panel admin-special-panel"><div className="panel-head module-table-head"><div><h2 className="panel-title">Product catalogue</h2><p className="section-caption">Maintain approved product definitions, disclosures, and version history.</p></div><span className="panel-note">0 products</span></div><div className="product-category-grid">{[["Funds","Fund factsheets, mandate and fee schedule"],["Equities","Issuer, listing venue and instrument details"],["Fixed income","Issuer, coupon, maturity and credit information"],["Deposits","Term, rate basis and institution details"],["Structured products","Payoff description, risks and documentation"]].map(([name,desc])=><div className="product-category-card" key={name}><span className="category-mark"></span><div><h3>{name}</h3><p>{desc}</p></div><span className="category-count">—</span></div>)}</div><div className="module-empty"><span className="empty-icon"><FileSearch size={19}/></span><h2 className="empty-title">Product catalogue is not populated</h2><p className="empty-copy">Product definitions, issuer details, risk disclosures, and approved versions will appear when a governed catalogue is connected.</p></div></section>
      <div className="panel directory-guidance"><span className="info-card-icon"><ShieldCheck size={17}/></span><div><h3>Product governance</h3><p>Published product information should be versioned and approved before client visibility. Risk disclosures and supporting documents must remain linked to the exact product version.</p></div></div>
    </section>}

    {area === "admin" && section === "reports" && <section className="admin-special-workspace">
      <div className="admin-workspace-metrics">
        <div className="panel admin-workspace-metric"><span className="summary-label">Available reports</span><span className="summary-value">—</span><span className="summary-foot">No report templates connected</span></div>
        <div className="panel admin-workspace-metric"><span className="summary-label">Generated this month</span><span className="summary-value">—</span><span className="summary-foot">No report history</span></div>
        <div className="panel admin-workspace-metric"><span className="summary-label">Scheduled</span><span className="summary-value">—</span><span className="summary-foot">No schedules configured</span></div>
        <div className="panel admin-workspace-metric"><span className="summary-label">Pending delivery</span><span className="summary-value">—</span><span className="summary-foot">No delivery queue</span></div>
      </div>
      <section className="panel admin-special-panel"><div className="panel-head module-table-head"><div><h2 className="panel-title">Reporting workspace</h2><p className="section-caption">Controlled reporting for portfolio oversight and client servicing.</p></div><span className="panel-note">Preview only</span></div><div className="report-template-grid">{[["Portfolio overview","Holdings, allocation and dated valuation"],["Client statement","Account and portfolio statement periods"],["Performance report","Time-weighted or money-weighted methodology"],["Exposure summary","Asset class, issuer and currency exposure"],["Activity report","Recorded transactions and adjustments"],["Risk review","Versioned risk profile and review history"]].map(([name,desc])=><article className="report-template-card" key={name}><span className="report-template-icon"><ClipboardList size={17}/></span><div><h3>{name}</h3><p>{desc}</p></div><button type="button" disabled aria-label={name+" unavailable"}>Unavailable</button></article>)}</div></section>
      <div className="panel directory-guidance"><span className="info-card-icon"><ShieldCheck size={17}/></span><div><h3>Controlled report delivery</h3><p>Report generation must verify operator permissions, client ownership, reporting period, and data freshness. Exported files should be private, logged, and time-limited.</p></div></div>
    </section>}

    {area === "admin" && section === "documents" && <section className="admin-special-workspace">
      <div className="admin-workspace-metrics">
        <div className="panel admin-workspace-metric"><span className="summary-label">Document records</span><span className="summary-value">—</span><span className="summary-foot">No metadata connected</span></div>
        <div className="panel admin-workspace-metric"><span className="summary-label">Awaiting scan</span><span className="summary-value">—</span><span className="summary-foot">No scanning service</span></div>
        <div className="panel admin-workspace-metric"><span className="summary-label">Quarantined</span><span className="summary-value">—</span><span className="summary-foot">No scan results</span></div>
        <div className="panel admin-workspace-metric"><span className="summary-label">Retention review</span><span className="summary-value">—</span><span className="summary-foot">No retention schedule</span></div>
      </div>
      <section className="panel admin-special-panel"><div className="panel-head module-table-head"><div><h2 className="panel-title">Document register</h2><p className="section-caption">Metadata and lifecycle oversight for privately stored records.</p></div><span className="panel-note">0 documents</span></div><div className="document-class-grid">{[["Identity & KYC","Identity evidence and verification files"],["Account records","Account opening and servicing documents"],["Portfolio reports","Valuation and investment reporting"],["Legal & agreements","Signed agreements and disclosures"],["Correspondence","Client communications and notices"],["Internal records","Operator-only administrative records"]].map(([name,desc])=><div className="document-class-card" key={name}><span className="document-class-icon"><FileSearch size={17}/></span><div><h3>{name}</h3><p>{desc}</p><small>No records</small></div></div>)}</div><div className="module-empty"><span className="empty-icon"><ShieldCheck size={19}/></span><h2 className="empty-title">No document metadata available</h2><p className="empty-copy">Files are not uploaded or stored by this preview. Production documents must use private storage, malware scanning, retention controls, and server-authorised access.</p></div></section>
    </section>}

    {!(area === "client" && section === "profile") && !(area === "admin" && ["clients","kyc-risk","portfolios","products","reports","documents"].includes(section)) && <>
    <section className="panel module-table-panel">
      <div className="panel-head module-table-head"><div><h2 className="panel-title">{moduleConfig.intro}</h2><p className="section-caption">A structured view ready for authorised records.</p></div><span className="panel-note">0 records</span></div>
      <div className="module-toolbar"><label className="module-search"><Search size={15} /><input aria-label={`Search ${moduleConfig.title}`} placeholder={`Search ${moduleConfig.title.toLowerCase()}`} disabled /></label><div className="module-toolbar-actions"><button className="module-filter" type="button" disabled><Filter size={14} /> Filters</button><button className="module-filter" type="button" disabled><Download size={14} /> Export</button></div></div>
      <div className="module-view-row"><span>Workspace views</span><div>{moduleConfig.actions.map((action) => <span className="module-view-chip" key={action}>{action}</span>)}</div></div>
      <div className="table-scroll"><table className="data-table"><thead><tr>{moduleConfig.columns.map((column) => <th key={column}>{column}</th>)}</tr></thead></table></div>
      <div className="module-empty"><span className="empty-icon"><FileSearch size={19} /></span><h2 className="empty-title">{moduleConfig.emptyTitle}</h2><p className="empty-copy">{moduleConfig.emptyCopy}</p><span className="empty-state-label">No records to display</span></div>
    </section>

    <section className="module-info-grid">
      <div className="panel module-info-card"><span className="info-card-icon"><CircleHelp size={17} /></span><div><h3>About this workspace</h3><p>{moduleConfig.description} This page is a visual layout preview; data access and actions are not enabled.</p></div></div>
      <div className="panel module-info-card"><span className="info-card-icon"><ShieldCheck size={17} /></span><div><h3>Data protection</h3><p>Records will require server-side authorisation and access checks before they can be displayed or changed.</p></div></div>
    </section>
    </>}

  </PreviewShell>;
}
