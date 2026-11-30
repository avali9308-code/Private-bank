export default function Loading() {
  return (
    <main className="preview-home" aria-busy="true" aria-label="Loading">
      <section className="preview-card" style={{ width: "min(520px, 100%)" }}>
        <div className="eyebrow">Private Banking Platform</div>
        <div style={{ height: 28, width: "58%", borderRadius: 6, background: "#edf1ed", marginTop: 18 }} />
        <div style={{ height: 12, width: "82%", borderRadius: 6, background: "#f0f3f0", marginTop: 18 }} />
        <div style={{ height: 12, width: "66%", borderRadius: 6, background: "#f0f3f0", marginTop: 10 }} />
        <p className="panel-note" style={{ marginTop: 26 }}>Loading platform view…</p>
      </section>
    </main>
  );
}
