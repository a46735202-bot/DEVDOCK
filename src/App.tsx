import { useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, Blocks, Check,
  ChevronDown, CircleAlert, CircleCheck, Clock3, Code2, Command,
  Cpu, Database, ExternalLink, FolderGit2, Gauge, Github, GitPullRequest, HardDrive,
  LayoutDashboard, Menu, Plus, Search, Settings2, ShieldCheck,
  Sparkles, Wifi, X, Zap
} from "lucide-react";
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis
} from "recharts";

type NavItem = "Overview" | "GitHub" | "Monitoring" | "API Status" | "Settings";

const activityData = [
  { day: "Mon", commits: 12 }, { day: "Tue", commits: 19 },
  { day: "Wed", commits: 15 }, { day: "Thu", commits: 27 },
  { day: "Fri", commits: 22 }, { day: "Sat", commits: 35 },
  { day: "Sun", commits: 29 }
];

const services = [
  { name: "GitHub API", detail: "api.github.com", latency: "124 ms", status: "Operational" },
  { name: "DevDock website", detail: "devdock.app", latency: "86 ms", status: "Operational" },
  { name: "Database", detail: "Primary connection", latency: "18 ms", status: "Operational" }
];

const navItems: { label: NavItem; icon: typeof LayoutDashboard }[] = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "GitHub", icon: Github },
  { label: "Monitoring", icon: Gauge },
  { label: "API Status", icon: Activity },
  { label: "Settings", icon: Settings2 }
];

function StatCard({ title, value, change, icon: Icon, positive = true }: {
  title: string; value: string; change: string; icon: typeof Github; positive?: boolean;
}) {
  return (
    <article className="stat-card">
      <div className="stat-top">
        <span className="eyebrow">{title}</span>
        <span className="stat-icon"><Icon size={18} /></span>
      </div>
      <div className="stat-value">{value}</div>
      <div className={`stat-change ${positive ? "positive" : "muted"}`}>
        {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        <span>{change}</span>
      </div>
    </article>
  );
}

function App() {
  const [active, setActive] = useState<NavItem>("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [showAddWidget, setShowAddWidget] = useState(false);
  const [extraWidget, setExtraWidget] = useState(false);
  const [range, setRange] = useState("7 days");

  const filteredNav = useMemo(
    () => navItems.filter(item => item.label.toLowerCase().includes(search.toLowerCase())),
    [search]
  );

  const selectNav = (label: NavItem) => {
    setActive(label);
    setMenuOpen(false);
    setSearchOpen(false);
    setSearch("");
  };

  return (
    <div className="app-shell">
      {menuOpen && <button className="mobile-scrim" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand-row">
          <div className="brand-mark"><Blocks size={21} strokeWidth={2.4} /></div>
          <span className="brand-name">devdock<span>.</span></span>
          <button className="icon-button mobile-close" onClick={() => setMenuOpen(false)} aria-label="Close navigation"><X size={18} /></button>
        </div>

        <div className="workspace-switcher">
          <div className="workspace-avatar">D</div>
          <div className="workspace-copy"><strong>Personal workspace</strong><span>Free plan</span></div>
          <ChevronDown size={15} className="dim" />
        </div>

        <div className="nav-section-label">WORKSPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-link ${active === label ? "active" : ""}`} onClick={() => selectNav(label)}>
              <Icon size={18} strokeWidth={1.9} /><span>{label}</span>
              {label === "API Status" && <span className="nav-dot" />}
            </button>
          ))}
        </nav>

        <div className="nav-section-label tools-label">YOUR TOOLS</div>
        <button className="nav-link" onClick={() => setShowAddWidget(true)}><Command size={18} /><span>Quick actions</span><span className="shortcut">⌘ K</span></button>
        <button className="nav-link" onClick={() => setActive("GitHub")}><FolderGit2 size={18} /><span>Repositories</span></button>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon"><Sparkles size={17} /></div>
            <strong>Make it yours</strong>
            <p>Build a workspace around the way you work.</p>
            <button onClick={() => setShowAddWidget(true)}>Explore widgets <ArrowUpRight size={14} /></button>
          </div>
          <div className="profile-row">
            <div className="profile-avatar">JD</div>
            <div className="profile-copy"><strong>Developer</strong><span>Local preview</span></div>
            <Settings2 size={17} className="dim" />
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>
            <div className="breadcrumb"><span>Workspace</span><span className="slash">/</span><strong>{active}</strong></div>
          </div>
          <div className="topbar-actions">
            <button className="search-trigger" onClick={() => setSearchOpen(v => !v)}><Search size={16} /><span>Search anything...</span><kbd>⌘ K</kbd></button>
            <button className="icon-button notification-button" aria-label="Notifications" onClick={() => setNoticeOpen(v => !v)}><Bell size={18} /><i /></button>
            <div className="top-avatar">JD</div>
          </div>
        </header>

        {searchOpen && (
          <div className="search-popover">
            <div className="search-input-wrap"><Search size={17} /><input autoFocus placeholder="Search navigation..." value={search} onChange={e => setSearch(e.target.value)} /><button onClick={() => setSearchOpen(false)}><X size={16} /></button></div>
            <div className="search-results">
              {filteredNav.map(({ label, icon: Icon }) => <button key={label} onClick={() => selectNav(label)}><Icon size={16} />{label}<span>Open</span></button>)}
              {filteredNav.length === 0 && <p>No matching pages found.</p>}
            </div>
          </div>
        )}

        {noticeOpen && (
          <div className="notification-popover">
            <div className="popover-heading"><strong>Notifications</strong><span>Just now</span></div>
            <div className="notification-item"><span className="notice-symbol"><CircleCheck size={16} /></span><div><strong>All demo services are operational</strong><p>Your sample status checks look healthy.</p></div></div>
            <div className="notification-item"><span className="notice-symbol purple"><Sparkles size={16} /></span><div><strong>Welcome to DevDock</strong><p>Your workspace is ready to customize.</p></div></div>
          </div>
        )}

        <div className="page-content">
          <section className="page-heading">
            <div><div className="date-label"><span className="live-pulse" /> YOUR DEVELOPER WORKSPACE</div><h1>{active === "Overview" ? "Good morning, developer" : active}</h1><p>{active === "Overview" ? "Here's what's happening across your projects today." : `Explore your ${active.toLowerCase()} workspace.`}</p></div>
            <button className="primary-button" onClick={() => setShowAddWidget(true)}><Plus size={17} /> Add widget</button>
          </section>

          {active !== "Overview" && (
            <div className="section-notice"><Sparkles size={18} /><div><strong>{active} preview</strong><p>This navigation section is ready for its next feature. The overview dashboard is available from the sidebar.</p></div><button onClick={() => setActive("Overview")}>Back to overview</button></div>
          )}

          <section className="welcome-banner">
            <div className="banner-glow" />
            <div className="banner-content"><div className="banner-kicker"><Zap size={14} /> YOUR WORKSPACE AT A GLANCE</div><h2>Build something<br /><span>remarkable today.</span></h2><p>Your projects, activity, and tools — all in one place.</p><div className="banner-actions"><button onClick={() => setActive("GitHub")}>Explore GitHub <ArrowUpRight size={15} /></button><span><ShieldCheck size={15} /> Your data stays yours</span></div></div>
            <div className="banner-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit-core"><Code2 size={48} /></div><div className="float-chip chip-one"><Github size={17} /> <span>GitHub</span></div><div className="float-chip chip-two"><Activity size={17} /> <span>Activity</span></div><div className="float-chip chip-three"><Database size={17} /> <span>Systems</span></div></div>
          </section>

          <section className="stats-grid" aria-label="Project statistics">
            <StatCard title="Repositories" value="24" change="3 added this month" icon={FolderGit2} />
            <StatCard title="Total stars" value="1,284" change="12.5% this month" icon={Github} />
            <StatCard title="Commits" value="186" change="8.2% this month" icon={Code2} />
            <StatCard title="Pull requests" value="18" change="6 awaiting review" icon={GitPullRequest} positive={false} />
          </section>

          <section className="content-grid">
            <article className="panel activity-panel">
              <div className="panel-heading"><div><div className="panel-title">Development activity</div><div className="panel-subtitle">Your contribution rhythm over time</div></div><select value={range} onChange={e => setRange(e.target.value)} aria-label="Activity date range"><option>7 days</option><option>30 days</option><option>90 days</option></select></div>
              <div className="chart-summary"><strong>186</strong><span>commits <b className="trend"><ArrowUpRight size={13} /> 8.2%</b></span></div>
              <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={activityData} margin={{ top: 12, right: 5, left: -22, bottom: 0 }}><defs><linearGradient id="activityFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8878ff" stopOpacity={0.30} /><stop offset="95%" stopColor="#8878ff" stopOpacity={0.01} /></linearGradient></defs><CartesianGrid stroke="#252735" strokeDasharray="3 5" vertical={false} /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#777b8e", fontSize: 11 }} dy={10} /><Tooltip contentStyle={{ background: "#171925", border: "1px solid #303246", borderRadius: 10, color: "#fff" }} cursor={{ stroke: "#6f63d9", strokeDasharray: "4 4" }} /><Area type="monotone" dataKey="commits" stroke="#9485ff" strokeWidth={2.5} fill="url(#activityFill)" activeDot={{ r: 5, fill: "#b2a8ff", stroke: "#171925", strokeWidth: 2 }} /></AreaChart></ResponsiveContainer></div>
              <div className="chart-foot"><span><i className="legend-dot" /> Commits</span><span>Illustrative sample data</span></div>
            </article>

            <article className="panel resources-panel">
              <div className="panel-heading"><div><div className="panel-title">System resources</div><div className="panel-subtitle">Local monitor preview</div></div><button className="more-button" aria-label="Resource information"><span>•••</span></button></div>
              <div className="resource-list">
                {[{ label: "CPU usage", value: 42, icon: Cpu, note: "Normal" }, { label: "Memory", value: 68, icon: Activity, note: "Moderate" }, { label: "Disk usage", value: 35, icon: HardDrive, note: "Healthy" }].map(item => <div className="resource-item" key={item.label}><div className="resource-meta"><span className="resource-name"><item.icon size={16} />{item.label}</span><strong>{item.value}%</strong></div><div className="progress-track"><div className="progress-fill" style={{ width: `${item.value}%` }} /></div><div className="resource-note">{item.note}<span>Sample metric</span></div></div>)}
              </div>
              <div className="resource-callout"><CircleAlert size={15} /><span>Connect a local agent to view live system metrics.</span></div>
            </article>
          </section>

          <section className="bottom-grid">
            <article className="panel services-panel">
              <div className="panel-heading"><div><div className="panel-title">Service health</div><div className="panel-subtitle">Your connected endpoints at a glance</div></div><button className="text-button" onClick={() => setActive("API Status")}>View all <ArrowUpRight size={14} /></button></div>
              <div className="service-table">
                {services.map(service => <div className="service-row" key={service.name}><div className="service-main"><span className="service-check"><Check size={13} /></span><div><strong>{service.name}</strong><small>{service.detail}</small></div></div><span className="service-latency"><Clock3 size={13} />{service.latency}</span><span className="status-pill"><i />{service.status}</span><button className="external-button" aria-label={`Open ${service.name}`}><ExternalLink size={15} /></button></div>)}
              </div>
              <div className="sample-footnote"><span className="sample-dot" /> Status values are sample data, not live checks.</div>
            </article>

            <article className="panel quick-panel">
              <div className="panel-heading"><div><div className="panel-title">Quick launch</div><div className="panel-subtitle">Your developer essentials</div></div><button className="more-button" aria-label="More quick links">•••</button></div>
              <div className="quick-links">
                <a href="https://github.com" target="_blank" rel="noreferrer"><span className="quick-icon github-icon"><Github size={18} /></span><span><strong>GitHub</strong><small>Code & collaborate</small></span><ExternalLink size={14} /></a>
                <a href="https://developer.mozilla.org" target="_blank" rel="noreferrer"><span className="quick-icon docs-icon"><Code2 size={18} /></span><span><strong>MDN Web Docs</strong><small>Developer reference</small></span><ExternalLink size={14} /></a>
                <a href="https://stackoverflow.com" target="_blank" rel="noreferrer"><span className="quick-icon stack-icon"><Blocks size={18} /></span><span><strong>Stack Overflow</strong><small>Find solutions</small></span><ExternalLink size={14} /></a>
              </div>
              {extraWidget && <div className="added-widget"><Sparkles size={15} /> Personal notes widget added to your preview.</div>}
              <button className="add-shortcut" onClick={() => setExtraWidget(v => !v)}><Plus size={15} /> {extraWidget ? "Remove notes widget" : "Add a widget"}</button>
            </article>
          </section>

          <footer className="footer"><span>© 2026 DevDock contributors</span><span><i className="footer-status" /> All demo systems operational</span><a href="https://github.com" target="_blank" rel="noreferrer">Open source <Github size={14} /></a></footer>
        </div>
      </main>

      {showAddWidget && <div className="modal-backdrop" onClick={() => setShowAddWidget(false)}><div className="widget-modal" onClick={e => e.stopPropagation()}><div className="modal-top"><div><span className="modal-kicker">MAKE IT YOURS</span><h3>Add to your workspace</h3><p>Choose a widget to add to this dashboard preview.</p></div><button className="icon-button" onClick={() => setShowAddWidget(false)} aria-label="Close"><X size={18} /></button></div><div className="widget-options">{[{ icon: Github, name: "GitHub activity", desc: "Repository and contribution stats" }, { icon: Gauge, name: "System monitor", desc: "CPU, memory, and disk metrics" }, { icon: Wifi, name: "API monitor", desc: "Endpoint health and response time" }, { icon: Sparkles, name: "Personal notes", desc: "A space for quick reminders" }].map(({ icon: Icon, name, desc }) => <button key={name} onClick={() => { setExtraWidget(true); setShowAddWidget(false); }}><span><Icon size={19} /></span><div><strong>{name}</strong><small>{desc}</small></div><Plus size={16} /></button>)}</div><div className="modal-footer">Widgets are preview-only in this starter release.</div></div></div>}
    </div>
  );
}


export default App;
