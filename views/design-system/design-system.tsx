import { useState } from "react";
import "./design-system.css";

// ─── Small helpers ────────────────────────────────────────────────────────────

function SectionHeader({ index, title }: { index: string; title: string }) {
  return (
    <>
      <p className="ds-section-label">{index}</p>
      <h2 className="ds-section-title">{title}</h2>
    </>
  );
}

function DemoBlock({ label, children }: { label?: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      {label && <p className="ds-caption" style={{ color: "var(--ds-text-muted)" }}>{label}</p>}
      {children}
    </div>
  );
}

// ─── Sections ────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <div className="ds-hero">
      <p className="ds-hero-eyebrow">Design System · Editorial Brutalism</p>
      <h1 className="ds-hero-title">
        Make things<br /><em>that matter.</em>
      </h1>
      <p className="ds-hero-body">
        A component reference built on structure, contrast, and typographic intent.
        Every element is purposeful — nothing is decorative without reason.
      </p>
      <div className="ds-hero-meta">
        <div className="ds-hero-meta-item">
          <span className="ds-hero-meta-label">Concept</span>
          <span className="ds-hero-meta-value">Editorial Brutalism</span>
        </div>
        <div className="ds-hero-meta-item">
          <span className="ds-hero-meta-label">Heading Font</span>
          <span className="ds-hero-meta-value">Libre Franklin</span>
        </div>
        <div className="ds-hero-meta-item">
          <span className="ds-hero-meta-label">Body Font</span>
          <span className="ds-hero-meta-value">Geist Mono</span>
        </div>
        <div className="ds-hero-meta-item">
          <span className="ds-hero-meta-label">Accent Font</span>
          <span className="ds-hero-meta-value">Space Mono</span>
        </div>
      </div>
    </div>
  );
}

function ColorSection() {
  const swatches = [
    { name: "Primary",    hex: "#48110c", bg: "#48110c", text: "#E8D5C8" },
    { name: "Secondary",  hex: "#9FADB4", bg: "#9FADB4", text: "#48110c" },
    { name: "Accent",     hex: "#E8D5C8", bg: "#E8D5C8", text: "#48110c" },
    { name: "Sidebar",    hex: "#D4D7D6", bg: "#D4D7D6", text: "#48110c" },
    { name: "Page",       hex: "#F0EDEA", bg: "#F0EDEA", text: "#48110c" },
    { name: "Text Muted", hex: "#7A6863", bg: "#7A6863", text: "#E8D5C8" },
  ];

  return (
    <div className="ds-section">
      <SectionHeader index="01 — Colors" title="Color Palette" />
      <div className="ds-swatches">
        {swatches.map((s) => (
          <div key={s.name} className="ds-swatch">
            <div className="ds-swatch-color" style={{ backgroundColor: s.bg }} />
            <div className="ds-swatch-info">
              <p className="ds-swatch-name">{s.name}</p>
              <p className="ds-swatch-hex">{s.hex}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TypographySection() {
  return (
    <div className="ds-section">
      <SectionHeader index="02 — Typography" title="Type Scale" />
      <div className="ds-type-specimen">

        <div className="ds-type-row">
          <div className="ds-type-meta">
            <span className="ds-type-label">H1 / Display</span>
            <span className="ds-type-spec">Libre Franklin · 4rem · 700</span>
          </div>
          <span className="ds-h1">The quick brown fox</span>
        </div>

        <div className="ds-type-row">
          <div className="ds-type-meta">
            <span className="ds-type-label">H2 / Title</span>
            <span className="ds-type-spec">Libre Franklin · 3rem · 700</span>
          </div>
          <span className="ds-h2">Design at scale</span>
        </div>

        <div className="ds-type-row">
          <div className="ds-type-meta">
            <span className="ds-type-label">H3 / Section</span>
            <span className="ds-type-spec">Libre Franklin · 2rem · 600</span>
          </div>
          <span className="ds-h3">Clarity drives decisions</span>
        </div>

        <div className="ds-type-row">
          <div className="ds-type-meta">
            <span className="ds-type-label">H4 / Subsection</span>
            <span className="ds-type-spec">Libre Franklin · 1.5rem · 600</span>
          </div>
          <span className="ds-h4">Make it intentional</span>
        </div>

        <div className="ds-type-row">
          <div className="ds-type-meta">
            <span className="ds-type-label">Body Large</span>
            <span className="ds-type-spec">Geist Mono · 1.125rem · 400</span>
          </div>
          <span className="ds-body-lg">
            I focus on real problems, not just new ideas. Understanding people comes first, technology follows.
          </span>
        </div>

        <div className="ds-type-row">
          <div className="ds-type-meta">
            <span className="ds-type-label">Body</span>
            <span className="ds-type-spec">Geist Mono · 1rem · 400</span>
          </div>
          <span className="ds-body">
            The goal isn't to build more, but to build what makes a difference. Every decision should be intentional, purposeful, and human-centered at its core.
          </span>
        </div>

        <div className="ds-type-row">
          <div className="ds-type-meta">
            <span className="ds-type-label">Caption</span>
            <span className="ds-type-spec">Geist Mono · 0.75rem · 400 · caps</span>
          </div>
          <span className="ds-caption">Design beyond screens · Focus: AI & Platform Experiences</span>
        </div>

        <div className="ds-type-row">
          <div className="ds-type-meta">
            <span className="ds-type-label">Mono / Accent</span>
            <span className="ds-type-spec">Space Mono · 0.875rem</span>
          </div>
          <span className="ds-mono">01  02  03  Status: Active  Version: 2.0.1</span>
        </div>

      </div>
    </div>
  );
}

function ButtonsSection() {
  return (
    <div className="ds-section">
      <SectionHeader index="03 — Buttons" title="Buttons & Actions" />

      <div style={{ display: "grid", gap: "2.5rem" }}>

        <DemoBlock label="Variants">
          <div className="ds-row" style={{ alignItems: "center" }}>
            <button className="ds-btn ds-btn-primary">Primary</button>
            <button className="ds-btn ds-btn-secondary">Secondary</button>
            <button className="ds-btn ds-btn-ghost">Ghost</button>
            <button className="ds-btn ds-btn-destructive">Destructive</button>
            <button className="ds-link">Text Link</button>
          </div>
        </DemoBlock>

        <DemoBlock label="Sizes">
          <div className="ds-row" style={{ alignItems: "center" }}>
            <button className="ds-btn ds-btn-primary ds-btn-sm">Small</button>
            <button className="ds-btn ds-btn-primary">Default</button>
            <button className="ds-btn ds-btn-primary ds-btn-lg">Large</button>
          </div>
        </DemoBlock>

        <DemoBlock label="Disabled States">
          <div className="ds-row" style={{ alignItems: "center" }}>
            <button className="ds-btn ds-btn-primary" disabled>Primary</button>
            <button className="ds-btn ds-btn-secondary" disabled>Secondary</button>
            <button className="ds-btn ds-btn-ghost" disabled>Ghost</button>
          </div>
        </DemoBlock>

        <DemoBlock label="With Icon Placeholder">
          <div className="ds-row" style={{ alignItems: "center" }}>
            <button className="ds-btn ds-btn-primary">
              <span style={{ fontSize: "0.875rem" }}>↗</span> Get Started
            </button>
            <button className="ds-btn ds-btn-secondary">
              <span style={{ fontSize: "0.875rem" }}>+</span> New Item
            </button>
            <button className="ds-btn ds-btn-ghost">
              <span style={{ fontSize: "0.875rem" }}>←</span> Back
            </button>
          </div>
        </DemoBlock>

      </div>
    </div>
  );
}

function FormsSection() {
  const [toggle, setToggle] = useState(false);

  return (
    <div className="ds-section">
      <SectionHeader index="04 — Forms" title="Form Elements" />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem" }}>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

          <div className="ds-form-group">
            <label className="ds-label ds-label-required">Full Name</label>
            <input className="ds-input" type="text" placeholder="e.g. Alex Chen" />
          </div>

          <div className="ds-form-group">
            <label className="ds-label">Email Address</label>
            <input className="ds-input" type="email" placeholder="you@company.com" />
            <span className="ds-helper-text">We'll only use this for account notifications.</span>
          </div>

          <div className="ds-form-group">
            <label className="ds-label">Error State</label>
            <input className="ds-input ds-input-error" type="email" placeholder="invalid@" defaultValue="invalid@" />
            <span className="ds-error-text">Please enter a valid email address.</span>
          </div>

          <div className="ds-form-group">
            <label className="ds-label">Disabled</label>
            <input className="ds-input" type="text" placeholder="Cannot edit" disabled />
          </div>

          <div className="ds-form-group">
            <label className="ds-label">Search</label>
            <div className="ds-search-wrapper">
              <span className="ds-search-icon">⌕</span>
              <input className="ds-input ds-input-search" type="search" placeholder="Search components…" />
            </div>
          </div>

        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

          <div className="ds-form-group">
            <label className="ds-label">Select / Dropdown</label>
            <div className="ds-select-wrapper">
              <select className="ds-select">
                <option value="">Choose an option</option>
                <option value="a">Option Alpha</option>
                <option value="b">Option Beta</option>
                <option value="c">Option Gamma</option>
              </select>
              <span className="ds-select-arrow">▾</span>
            </div>
          </div>

          <div className="ds-form-group">
            <label className="ds-label">Message</label>
            <textarea className="ds-textarea" placeholder="Write something intentional…" />
          </div>

          <div className="ds-form-group">
            <label className="ds-label">Checkboxes</label>
            <div className="ds-check-group">
              <label className="ds-check-label">
                <input type="checkbox" defaultChecked />
                <span>AI &amp; Platform Experiences</span>
              </label>
              <label className="ds-check-label">
                <input type="checkbox" />
                <span>Design Leadership</span>
              </label>
              <label className="ds-check-label">
                <input type="checkbox" />
                <span>Customer Obsession</span>
              </label>
            </div>
          </div>

          <div className="ds-form-group">
            <label className="ds-label">Radio Group</label>
            <div className="ds-radio-group">
              <label className="ds-radio-label">
                <input type="radio" name="demo-radio" defaultChecked />
                <span>Systems &amp; Innovation</span>
              </label>
              <label className="ds-radio-label">
                <input type="radio" name="demo-radio" />
                <span>Alignment at Scale</span>
              </label>
              <label className="ds-radio-label">
                <input type="radio" name="demo-radio" />
                <span>Design Beyond Screens</span>
              </label>
            </div>
          </div>

          <div className="ds-form-group">
            <label className="ds-label">Toggles</label>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <label className="ds-toggle-label">
                <span className="ds-toggle">
                  <input type="checkbox" checked={toggle} onChange={() => setToggle(!toggle)} />
                  <span className="ds-toggle-track" />
                </span>
                <span>Notifications {toggle ? "enabled" : "disabled"}</span>
              </label>
              <label className="ds-toggle-label">
                <span className="ds-toggle">
                  <input type="checkbox" defaultChecked />
                  <span className="ds-toggle-track" />
                </span>
                <span>Dark mode (on)</span>
              </label>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

function CardsSection() {
  return (
    <div className="ds-section">
      <SectionHeader index="05 — Cards" title="Cards" />
      <div className="ds-row">

        <div className="ds-card" style={{ flex: "1", minWidth: "220px", maxWidth: "320px" }}>
          <p className="ds-card-eyebrow">Strategy</p>
          <h3 className="ds-card-title">Clarity Drives Decisions</h3>
          <p className="ds-card-body">
            Good design begins with understanding. We invest time upfront to understand the problem space before proposing any solution.
          </p>
          <div className="ds-card-footer">
            <span className="ds-badge ds-badge-info">Active</span>
            <button className="ds-link" style={{ fontSize: "0.875rem" }}>Read more →</button>
          </div>
        </div>

        <div className="ds-card-feature">
          <p className="ds-card-eyebrow">Feature</p>
          <h3 className="ds-card-title">Make It Intentional</h3>
          <p className="ds-card-body">
            Every element on screen has a reason to exist. We remove everything that doesn't serve the user's goal.
          </p>
          <button className="ds-btn ds-btn-primary ds-btn-sm" style={{ alignSelf: "flex-start" }}>
            Explore
          </button>
        </div>

        <div style={{ display: "flex", gap: "0", flex: "1", minWidth: "220px" }}>
          <div className="ds-card-stat">
            <span className="ds-card-stat-value">84%</span>
            <span className="ds-card-stat-label">Adoption Rate</span>
          </div>
          <div className="ds-card-stat" style={{ backgroundColor: "var(--ds-bg-main)", color: "var(--ds-text-dark)" }}>
            <span className="ds-card-stat-value" style={{ color: "var(--ds-text-dark)" }}>12k</span>
            <span className="ds-card-stat-label">Components Used</span>
          </div>
        </div>

      </div>
    </div>
  );
}

function BadgesSection() {
  return (
    <div className="ds-section">
      <SectionHeader index="06 — Badges" title="Badges & Tags" />
      <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>

        <DemoBlock label="Status Variants">
          <div className="ds-row" style={{ flexWrap: "wrap" }}>
            <span className="ds-badge ds-badge-default">Default</span>
            <span className="ds-badge ds-badge-secondary">Secondary</span>
            <span className="ds-badge ds-badge-success">Success</span>
            <span className="ds-badge ds-badge-warning">Warning</span>
            <span className="ds-badge ds-badge-danger">Error</span>
            <span className="ds-badge ds-badge-info">Info</span>
            <span className="ds-badge ds-badge-neutral">Neutral</span>
          </div>
        </DemoBlock>

        <DemoBlock label="With Status Dot">
          <div className="ds-row" style={{ flexWrap: "wrap" }}>
            <span className="ds-badge ds-badge-success ds-badge-dot">Online</span>
            <span className="ds-badge ds-badge-warning ds-badge-dot">Away</span>
            <span className="ds-badge ds-badge-danger ds-badge-dot">Offline</span>
            <span className="ds-badge ds-badge-neutral ds-badge-dot">Idle</span>
          </div>
        </DemoBlock>

      </div>
    </div>
  );
}

function TableSection() {
  const rows = [
    { name: "Figma Design System",  owner: "Alex Chen",    status: "Active",   date: "Jan 12, 2026", badge: "ds-badge-success" },
    { name: "Component Library v2", owner: "Morgan Lee",   status: "Review",   date: "Feb 03, 2026", badge: "ds-badge-warning" },
    { name: "Brand Guidelines",     owner: "Jordan Kim",   status: "Draft",    date: "Feb 18, 2026", badge: "ds-badge-neutral" },
    { name: "Icon Set 3.0",         owner: "Riley Park",   status: "Active",   date: "Jan 28, 2026", badge: "ds-badge-success" },
    { name: "Motion Principles",    owner: "Casey Ward",   status: "Archived", date: "Dec 05, 2025", badge: "ds-badge-secondary" },
  ];

  return (
    <div className="ds-section">
      <SectionHeader index="07 — Table" title="Data Table" />
      <div className="ds-table-wrapper">
        <table className="ds-table">
          <thead>
            <tr>
              <th className="ds-table-sortable">Project Name ↕</th>
              <th>Owner</th>
              <th className="ds-table-sortable">Status ↕</th>
              <th className="ds-table-sortable">Last Updated ↕</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name}>
                <td style={{ fontWeight: 600 }}>{row.name}</td>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <div className="ds-avatar ds-avatar-sm">
                      {row.owner.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <span>{row.owner}</span>
                  </div>
                </td>
                <td>
                  <span className={`ds-badge ${row.badge}`}>{row.status}</span>
                </td>
                <td style={{ color: "var(--ds-text-muted)", fontFamily: "var(--ds-font-mono)", fontSize: "0.8125rem" }}>
                  {row.date}
                </td>
                <td>
                  <div style={{ display: "flex", gap: "0.75rem" }}>
                    <button className="ds-link" style={{ fontSize: "0.8125rem" }}>Edit</button>
                    <button className="ds-link" style={{ fontSize: "0.8125rem", color: "#c0392b" }}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TabsSection() {
  const [active, setActive] = useState(0);
  const tabs = ["Overview", "Components", "Guidelines", "Changelog"];
  const content = [
    "This design system is built on the principles of editorial brutalism — structured, intentional, and high-contrast.",
    "All components follow a zero-radius, border-heavy aesthetic. They are compositional and purpose-driven.",
    "Design guidelines emphasize legibility, hierarchy, and restraint. No element is decorative without purpose.",
    "v2.0.1 — Added toggle, avatar group, skeleton loaders, and pagination components.",
  ];

  return (
    <div className="ds-section">
      <SectionHeader index="08 — Tabs" title="Tabs" />
      <div className="ds-tabs">
        <div className="ds-tab-list" role="tablist">
          {tabs.map((tab, i) => (
            <button
              key={tab}
              role="tab"
              className={`ds-tab ${i === active ? "active" : ""}`}
              onClick={() => setActive(i)}
              aria-selected={i === active}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="ds-tab-content" role="tabpanel">
          <p className="ds-body">{content[active]}</p>
        </div>
      </div>
    </div>
  );
}

function NavigationSection() {
  const [activeNav, setActiveNav] = useState(1);
  const navItems = [
    { label: "About Me",   num: "01" },
    { label: "Philosophy", num: "02" },
    { label: "Work",       num: "03" },
    { label: "Contact",    num: "04" },
    { label: "Settings",   num: "05" },
  ];

  return (
    <div className="ds-section">
      <SectionHeader index="09 — Navigation" title="Sidebar Navigation" />
      <div className="ds-nav-demo">
        <nav className="ds-nav-demo-sidebar" aria-label="Demo navigation">
          <div className="ds-nav-demo-sidebar-head">
            <p className="ds-caption">Design System</p>
            <p className="ds-h4">Editorial</p>
          </div>
          {navItems.map((item, i) => (
            <button
              key={item.label}
              className={`ds-nav-item ${i === activeNav ? "active" : ""}`}
              onClick={() => setActiveNav(i)}
            >
              <span>{item.label}</span>
              <span className="ds-nav-number">{item.num}</span>
            </button>
          ))}
        </nav>
        <div className="ds-nav-demo-content">
          <p className="ds-caption" style={{ marginBottom: "0.75rem" }}>Active view</p>
          <p className="ds-h3" style={{ fontSize: "1.5rem" }}>{navItems[activeNav].label}</p>
          <p className="ds-body" style={{ marginTop: "1rem", color: "var(--ds-text-muted)" }}>
            Content for the <strong>{navItems[activeNav].label}</strong> section would render here. The sidebar tracks the active state with a filled background.
          </p>
        </div>
      </div>
    </div>
  );
}

function ModalSection() {
  return (
    <div className="ds-section">
      <SectionHeader index="10 — Modal" title="Modal Dialog" />
      <div className="ds-modal-demo">
        <div className="ds-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div className="ds-modal-header">
            <h3 className="ds-modal-title" id="modal-title">Confirm Action</h3>
            <button className="ds-modal-close" aria-label="Close dialog">✕</button>
          </div>
          <div className="ds-modal-body">
            <p>
              You're about to publish <strong>Component Library v2</strong> to production.
              This will make your design tokens and components available to all downstream teams.
            </p>
            <p style={{ marginTop: "1rem", color: "var(--ds-text-muted)", fontSize: "0.875rem" }}>
              This action cannot be undone without raising a rollback request.
            </p>
          </div>
          <div className="ds-modal-footer">
            <button className="ds-btn ds-btn-secondary ds-btn-sm">Cancel</button>
            <button className="ds-btn ds-btn-primary ds-btn-sm">Confirm Publish</button>
          </div>
        </div>
      </div>
      <p className="ds-helper-text" style={{ marginTop: "1rem" }}>
        Static preview of modal. The offset box-shadow (12px 12px 0 #48110c) reinforces the editorial aesthetic.
      </p>
    </div>
  );
}

function AlertsSection() {
  return (
    <div className="ds-section">
      <SectionHeader index="11 — Alerts" title="Alerts & Notifications" />
      <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
        <div className="ds-alert ds-alert-info" style={{ borderBottom: "1px solid rgba(26,82,118,0.15)" }}>
          <span className="ds-alert-icon">ℹ</span>
          <div className="ds-alert-content">
            <p className="ds-alert-title">Information</p>
            <p>Your design system documentation has been updated. Review the changelog for details.</p>
          </div>
        </div>
        <div className="ds-alert ds-alert-success" style={{ borderBottom: "1px solid rgba(45,106,79,0.15)" }}>
          <span className="ds-alert-icon">✓</span>
          <div className="ds-alert-content">
            <p className="ds-alert-title">Success</p>
            <p>Component Library v2 has been published successfully to all downstream teams.</p>
          </div>
        </div>
        <div className="ds-alert ds-alert-warning" style={{ borderBottom: "1px solid rgba(123,86,0,0.15)" }}>
          <span className="ds-alert-icon">⚠</span>
          <div className="ds-alert-content">
            <p className="ds-alert-title">Warning</p>
            <p>You have 3 deprecated tokens in use. Migrate before the next major release.</p>
          </div>
        </div>
        <div className="ds-alert ds-alert-error">
          <span className="ds-alert-icon">✕</span>
          <div className="ds-alert-content">
            <p className="ds-alert-title">Error</p>
            <p>Failed to sync design tokens. Check your Figma API credentials and try again.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MiscSection() {
  return (
    <div className="ds-section">
      <SectionHeader index="12 — Miscellaneous" title="Breadcrumbs, Progress & Pagination" />

      <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>

        <DemoBlock label="Breadcrumbs">
          <ol className="ds-breadcrumb">
            <li><a href="#">Home</a></li>
            <li><span className="ds-breadcrumb-sep">/</span> <a href="#">Design System</a></li>
            <li><span className="ds-breadcrumb-sep">/</span> Components</li>
          </ol>
        </DemoBlock>

        <DemoBlock label="Progress Bars">
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", maxWidth: "480px" }}>
            <div className="ds-progress-group">
              <div className="ds-progress-header"><span>Component Coverage</span><span>84%</span></div>
              <div className="ds-progress-track"><div className="ds-progress-fill" style={{ width: "84%" }} /></div>
            </div>
            <div className="ds-progress-group">
              <div className="ds-progress-header"><span>Token Adoption</span><span>62%</span></div>
              <div className="ds-progress-track ds-progress-track-lg"><div className="ds-progress-fill" style={{ width: "62%" }} /></div>
            </div>
            <div className="ds-progress-group">
              <div className="ds-progress-header"><span>Accessibility Audit</span><span>40%</span></div>
              <div className="ds-progress-track"><div className="ds-progress-fill" style={{ width: "40%" }} /></div>
            </div>
          </div>
        </DemoBlock>

        <DemoBlock label="Pagination">
          <ul className="ds-pagination" aria-label="Pagination">
            <li className="ds-page-item disabled"><button aria-label="Previous">‹ Prev</button></li>
            <li className="ds-page-item active"><button aria-current="page">1</button></li>
            <li className="ds-page-item"><button>2</button></li>
            <li className="ds-page-item"><button>3</button></li>
            <li className="ds-page-item"><button>…</button></li>
            <li className="ds-page-item"><button>12</button></li>
            <li className="ds-page-item"><button aria-label="Next">Next ›</button></li>
          </ul>
        </DemoBlock>

      </div>
    </div>
  );
}

function AvatarsSection() {
  return (
    <div className="ds-section">
      <SectionHeader index="13 — Avatars" title="Avatars" />
      <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>

        <DemoBlock label="Sizes">
          <div className="ds-row" style={{ alignItems: "center" }}>
            <div className="ds-avatar ds-avatar-sm">AC</div>
            <div className="ds-avatar ds-avatar-md">ML</div>
            <div className="ds-avatar ds-avatar-lg">JK</div>
            <div className="ds-avatar ds-avatar-xl">RP</div>
          </div>
        </DemoBlock>

        <DemoBlock label="Dark Variant">
          <div className="ds-row" style={{ alignItems: "center" }}>
            <div className="ds-avatar ds-avatar-sm ds-avatar-dark">AC</div>
            <div className="ds-avatar ds-avatar-md ds-avatar-dark">ML</div>
            <div className="ds-avatar ds-avatar-lg ds-avatar-dark">JK</div>
          </div>
        </DemoBlock>

        <DemoBlock label="Avatar Group">
          <div className="ds-avatar-group">
            <div className="ds-avatar ds-avatar-md">AC</div>
            <div className="ds-avatar ds-avatar-md ds-avatar-dark">ML</div>
            <div className="ds-avatar ds-avatar-md">JK</div>
            <div className="ds-avatar ds-avatar-md">RP</div>
            <div className="ds-avatar ds-avatar-md" style={{ backgroundColor: "var(--ds-bg-warm)" }}>+3</div>
          </div>
        </DemoBlock>

      </div>
    </div>
  );
}

function DropdownSection() {
  return (
    <div className="ds-section">
      <SectionHeader index="14 — Dropdown" title="Dropdown Menu" />
      <p className="ds-helper-text" style={{ marginBottom: "1.5rem" }}>
        Shown in static open state for reference purposes.
      </p>
      <div style={{ display: "flex", gap: "4rem", flexWrap: "wrap", alignItems: "flex-start" }}>

        <div className="ds-dropdown-wrapper">
          <button className="ds-btn ds-btn-secondary ds-btn-sm">Options ▾</button>
          <ul className="ds-dropdown-menu" style={{ position: "static", marginTop: "0.25rem" }}>
            <li className="ds-dropdown-label">Actions</li>
            <li className="ds-dropdown-item"><span className="ds-dropdown-item-icon">✎</span> Edit</li>
            <li className="ds-dropdown-item"><span className="ds-dropdown-item-icon">⎘</span> Duplicate</li>
            <li className="ds-dropdown-item"><span className="ds-dropdown-item-icon">↗</span> Share</li>
            <li className="ds-dropdown-divider" />
            <li className="ds-dropdown-item" style={{ color: "#c0392b" }}><span className="ds-dropdown-item-icon">✕</span> Delete</li>
          </ul>
        </div>

        <div>
          <div className="ds-tooltip-wrapper" style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
            <div className="ds-tooltip">This is a tooltip</div>
            <button className="ds-btn ds-btn-secondary ds-btn-sm">Hover for tooltip</button>
          </div>
          <p className="ds-helper-text" style={{ marginTop: "1rem" }}>
            Tooltip — CSS-only, offset above the trigger.
          </p>
        </div>

      </div>
    </div>
  );
}

function SkeletonSection() {
  return (
    <div className="ds-section">
      <SectionHeader index="15 — Loading" title="Skeleton Loaders" />
      <div className="ds-row">

        <div style={{ flex: "1", minWidth: "220px", maxWidth: "320px", border: "1px solid var(--ds-border)", padding: "2rem" }}>
          <div className="ds-skeleton ds-skeleton-image" style={{ marginBottom: "1.5rem" }} />
          <div className="ds-skeleton ds-skeleton-title" style={{ width: "70%" }} />
          <div className="ds-skeleton ds-skeleton-text" style={{ width: "100%" }} />
          <div className="ds-skeleton ds-skeleton-text" style={{ width: "90%" }} />
          <div className="ds-skeleton ds-skeleton-text" style={{ width: "60%" }} />
          <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem" }}>
            <div className="ds-skeleton" style={{ width: "80px", height: "36px" }} />
            <div className="ds-skeleton" style={{ width: "80px", height: "36px" }} />
          </div>
        </div>

        <div style={{ flex: "1", minWidth: "220px", maxWidth: "400px", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {[1, 2, 3].map((i) => (
            <div key={i} style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
              <div className="ds-skeleton ds-avatar ds-avatar-md" style={{ borderRadius: "50%", flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div className="ds-skeleton ds-skeleton-text" style={{ width: "40%", marginBottom: "0.375rem" }} />
                <div className="ds-skeleton ds-skeleton-text" style={{ width: "75%" }} />
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

// ─── Page Sidebar Nav ─────────────────────────────────────────────────────────

const sections = [
  { id: "colors",      label: "Colors",          num: "01" },
  { id: "typography",  label: "Typography",       num: "02" },
  { id: "buttons",     label: "Buttons",          num: "03" },
  { id: "forms",       label: "Forms",            num: "04" },
  { id: "cards",       label: "Cards",            num: "05" },
  { id: "badges",      label: "Badges",           num: "06" },
  { id: "table",       label: "Table",            num: "07" },
  { id: "tabs",        label: "Tabs",             num: "08" },
  { id: "navigation",  label: "Navigation",       num: "09" },
  { id: "modal",       label: "Modal",            num: "10" },
  { id: "alerts",      label: "Alerts",           num: "11" },
  { id: "misc",        label: "Misc / Utils",     num: "12" },
  { id: "avatars",     label: "Avatars",          num: "13" },
  { id: "dropdown",    label: "Dropdown",         num: "14" },
  { id: "skeleton",    label: "Skeleton",         num: "15" },
];

// ─── Root Component ───────────────────────────────────────────────────────────

export default function DesignSystem() {
  const [activeSection, setActiveSection] = useState("colors");

  const scrollTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(`ds-${id}`)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="ds-page">
      <div className="ds-layout">

        {/* Sidebar */}
        <aside className="ds-sidebar" aria-label="Component navigation">
          <div className="ds-sidebar-header">
            <p className="ds-sidebar-title">Design System</p>
            <p className="ds-sidebar-subtitle">Editorial Brutalism</p>
          </div>
          {sections.map((s) => (
            <button
              key={s.id}
              className={`ds-nav-item ${activeSection === s.id ? "active" : ""}`}
              onClick={() => scrollTo(s.id)}
            >
              <span>{s.label}</span>
              <span className="ds-nav-number">{s.num}</span>
            </button>
          ))}
        </aside>

        {/* Main Content */}
        <main className="ds-main">
          <HeroSection />
          <div id="ds-colors">        <ColorSection />      </div>
          <div id="ds-typography">    <TypographySection /> </div>
          <div id="ds-buttons">       <ButtonsSection />    </div>
          <div id="ds-forms">         <FormsSection />      </div>
          <div id="ds-cards">         <CardsSection />      </div>
          <div id="ds-badges">        <BadgesSection />     </div>
          <div id="ds-table">         <TableSection />      </div>
          <div id="ds-tabs">          <TabsSection />       </div>
          <div id="ds-navigation">    <NavigationSection /> </div>
          <div id="ds-modal">         <ModalSection />      </div>
          <div id="ds-alerts">        <AlertsSection />     </div>
          <div id="ds-misc">          <MiscSection />       </div>
          <div id="ds-avatars">       <AvatarsSection />    </div>
          <div id="ds-dropdown">      <DropdownSection />   </div>
          <div id="ds-skeleton">      <SkeletonSection />   </div>
        </main>

      </div>
    </div>
  );
}
