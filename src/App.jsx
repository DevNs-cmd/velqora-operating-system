import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import {
  ArrowRight,
  BarChart3,
  Bell,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  FileSignature,
  LockKeyhole,
  LogOut,
  Mail,
  PanelLeft,
  Search,
  ShieldCheck,
  Sparkles,
  WalletCards,
} from "lucide-react";
import React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { liveTimeline, roles } from "./data/platform.js";

const logoPath = "/assets/velqora-logo.png";

const roleCopy = {
  artist: {
    greeting: "Artist Portal",
    headline: "Manage bookings, media kits, pricing, and career momentum from one calm studio.",
    intro: "Your workspace focuses on the work that gets you booked, paid, and trusted without burying you in operations.",
    cta: "Open Artist Portal",
    next: ["Approve Hyderabad offer", "Refresh media kit", "Review fan demand forecast"],
    metrics: [
      ["Confirmed bookings", "12", "+4 this month"],
      ["Revenue forecast", "$148K", "84% confidence"],
      ["Profile strength", "94%", "ready to pitch"],
    ],
    spotlight: "AI recommends raising weekend headline pricing by 8% in premium venues.",
  },
  organizer: {
    greeting: "Organizer Portal",
    headline: "Plan events, coordinate crews, close contracts, and monitor execution without the noise.",
    intro: "Built for event teams that need clarity across talent, vendors, payments, timelines, and risk.",
    cta: "Open Organizer Portal",
    next: ["Lock final run sheet", "Confirm sponsor staffing", "Send vendor payment batch"],
    metrics: [
      ["Live events", "38", "7 need review"],
      ["Success forecast", "96%", "on track"],
      ["Crew coverage", "91%", "2 gaps open"],
    ],
    spotlight: "Move soundcheck 18 minutes earlier to protect the headline changeover window.",
  },
  venue: {
    greeting: "Venue Portal",
    headline: "Control availability, technical inventory, staff planning, and revenue pipeline.",
    intro: "A practical operating desk for venue teams managing bookings, production assets, and occupancy.",
    cta: "Open Venue Portal",
    next: ["Publish Friday availability", "Audit lighting inventory", "Assign front-of-house team"],
    metrics: [
      ["Occupancy", "74%", "+12% trend"],
      ["Pipeline", "$310K", "next 60 days"],
      ["Assets ready", "88%", "maintenance queued"],
    ],
    spotlight: "Premium electronic bookings are outperforming baseline demand by 22% this quarter.",
  },
  sponsor: {
    greeting: "Sponsor Portal",
    headline: "Find the right artists and events, forecast ROI, and manage brand activations.",
    intro: "Designed for sponsorship teams comparing audiences, cultural fit, campaign value, and delivery risk.",
    cta: "Open Sponsor Portal",
    next: ["Shortlist 6 artists", "Approve activation budget", "Compare audience overlap"],
    metrics: [
      ["Active campaigns", "14", "3 launching"],
      ["ROI index", "3.8x", "+0.6x"],
      ["Audience reach", "2.4M", "verified"],
    ],
    spotlight: "Luxury festival crossover is the strongest match for your Q3 beverage campaign.",
  },
  enterprise: {
    greeting: "Enterprise Portal",
    headline: "Run multi-region teams with permissions, compliance, analytics, and connected workflows.",
    intro: "For organizations that need governance, audit history, API access, and repeatable operating standards.",
    cta: "Open Enterprise Portal",
    next: ["Review role hierarchy", "Export compliance log", "Approve API access request"],
    metrics: [
      ["Regions", "9", "synced"],
      ["Audit streams", "41", "clean"],
      ["Permissions", "99%", "policy aligned"],
    ],
    spotlight: "North America and GCC teams can share one white-label workflow with region-level controls.",
  },
};

const authFields = {
  signin: [
    { id: "email", label: "Email", type: "email", placeholder: "name@company.com", autoComplete: "email" },
    { id: "password", label: "Password", type: "password", placeholder: "Enter password", autoComplete: "current-password" },
  ],
  signup: [
    { id: "name", label: "Full name", type: "text", placeholder: "Your name", autoComplete: "name" },
    { id: "email", label: "Work email", type: "email", placeholder: "name@company.com", autoComplete: "email" },
    { id: "password", label: "Create password", type: "password", placeholder: "Minimum 8 characters", autoComplete: "new-password" },
  ],
};

function SplashExperience({ onComplete }) {
  const waveRef = useRef();

  useEffect(() => {
    const timer = window.setTimeout(onComplete, 5600);
    const ctx = gsap.context(() => {
      gsap.fromTo(".splash-logo", { scale: 0.88, opacity: 0, filter: "blur(18px)" }, { scale: 1, opacity: 1, filter: "blur(0px)", duration: 1.1, ease: "power3.out", delay: 0.45 });
      gsap.fromTo(".tag-letter", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, stagger: 0.026, delay: 1.72, ease: "power2.out" });
      gsap.fromTo(".wave-bar", { scaleY: 0.08, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.8, stagger: { each: 0.025, from: "center" }, delay: 2.75, ease: "elastic.out(1, 0.5)" });
      gsap.to(".splash-grid-line", { opacity: 0.78, scaleX: 1, scaleY: 1, duration: 0.9, stagger: 0.035, delay: 3.85, ease: "power2.out" });
    }, waveRef);
    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [onComplete]);

  const tagline = "Crafting Unforgettable Live Experiences";
  const bars = Array.from({ length: 36 }, (_, index) => index);
  const gridLines = Array.from({ length: 28 }, (_, index) => index);

  return (
    <motion.div className="splash" exit={{ opacity: 0, scale: 1.025 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
      <div className="splash-particles" />
      <div className="splash-core" ref={waveRef}>
        <div className="splash-logo-wrap">
          <img className="splash-logo" src={logoPath} alt="Velqora" />
          <span className="gold-sweep" />
        </div>
        <div className="splash-tagline" aria-label={tagline}>
          {tagline.split("").map((letter, index) => (
            <span className="tag-letter" aria-hidden="true" key={`${letter}-${index}`}>
              {letter === " " ? "\u00A0" : letter}
            </span>
          ))}
        </div>
        <div className="soundwave" aria-hidden="true">
          {bars.map((bar) => (
            <span className="wave-bar" key={bar} style={{ "--h": `${18 + Math.sin(bar * 0.68) * 16 + (bar % 5) * 3}px`, "--d": `${bar * 24}ms` }} />
          ))}
        </div>
        <div className="splash-grid" aria-hidden="true">
          {gridLines.map((line) => (
            <span className="splash-grid-line" key={line} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function AppLogo() {
  return (
    <div className="app-logo">
      <img src={logoPath} alt="Velqora" />
      <div>
        <strong>Velqora</strong>
        <span>Live entertainment OS</span>
      </div>
    </div>
  );
}

function RoleOption({ role, active, onSelect }) {
  const Icon = role.icon;

  return (
    <button className={`role-option ${active ? "active" : ""}`} onClick={() => onSelect(role)} type="button">
      <span className="role-option-icon">
        <Icon size={19} />
      </span>
      <span>
        <strong>{role.label}</strong>
        <small>{role.headline}</small>
      </span>
      <ChevronRight size={17} />
    </button>
  );
}

function AuthScreen({ authMode, setAuthMode, selectedRole, setSelectedRole, onEnter }) {
  const selectedCopy = roleCopy[selectedRole.id];
  const SelectedRoleIcon = selectedRole.icon;

  return (
    <motion.section className="auth-screen" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
      <div className="auth-hero panel">
        <AppLogo />
        <div className="auth-copy">
          <span className="eyebrow">Velqora Access Layer</span>
          <h1>Premium portals for the live entertainment economy.</h1>
          <p>
            Velqora now opens through dedicated portals for artists, organizers, venues, sponsors, and enterprise teams.
            Pick a role, sign in, and see only the tools that matter to that user.
          </p>
        </div>
        <div className="role-picker" aria-label="Choose portal">
          {roles.map((role) => (
            <RoleOption role={role} active={role.id === selectedRole.id} onSelect={setSelectedRole} key={role.id} />
          ))}
        </div>
      </div>

      <div className="auth-card panel">
        <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
          <button className={authMode === "signin" ? "active" : ""} onClick={() => setAuthMode("signin")} type="button">
            Sign in
          </button>
          <button className={authMode === "signup" ? "active" : ""} onClick={() => setAuthMode("signup")} type="button">
            Create account
          </button>
        </div>

        <div className="selected-portal">
          <SelectedRoleIcon size={22} />
          <div>
            <span>Entering as</span>
            <strong>{selectedCopy.greeting}</strong>
          </div>
        </div>

        <form
          className="auth-form"
          onSubmit={(event) => {
            event.preventDefault();
            onEnter(selectedRole);
          }}
        >
          {authFields[authMode].map((field) => (
            <label key={field.id}>
              <span>{field.label}</span>
              <input type={field.type} placeholder={field.placeholder} autoComplete={field.autoComplete} required />
            </label>
          ))}
          <button className="primary-button" type="submit">
            {selectedCopy.cta}
            <ArrowRight size={17} />
          </button>
        </form>

        <div className="auth-assurance">
          <span>
            <ShieldCheck size={16} />
            Role-based access
          </span>
          <span>
            <LockKeyhole size={16} />
            Secure portal demo
          </span>
        </div>
      </div>
    </motion.section>
  );
}

function PortalHeader({ activeRole, onSignOut, searchQuery, setSearchQuery, onNotify }) {
  return (
    <header className="portal-header panel">
      <AppLogo />
      <label className="portal-search">
        <Search size={17} />
        <input
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder={`Search ${activeRole.label.toLowerCase()} tools, contracts, tasks...`}
          aria-label={`Search ${activeRole.label} portal`}
        />
      </label>
      <div className="portal-actions">
        <button className="icon-button" type="button" aria-label="Notifications" title="Notifications" onClick={onNotify}>
          <Bell size={18} />
        </button>
        <button className="secondary-button" type="button" onClick={onSignOut}>
          <LogOut size={16} />
          Sign out
        </button>
      </div>
    </header>
  );
}

function RoleTabs({ activeRole, onChange }) {
  return (
    <nav className="role-tabs panel" aria-label="Switch portal">
      {roles.map((role) => {
        const Icon = role.icon;
        return (
          <button className={role.id === activeRole.id ? "active" : ""} onClick={() => onChange(role)} key={role.id} type="button">
            <Icon size={17} />
            <span>{role.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

function MetricStrip({ activeRole }) {
  return (
    <section className="metric-strip">
      {roleCopy[activeRole.id].metrics.map(([label, value, note]) => (
        <article className="portal-metric panel" key={label}>
          <span>{label}</span>
          <strong>{value}</strong>
          <small>{note}</small>
        </article>
      ))}
    </section>
  );
}

function PortalModuleCard({ title, detail, icon: Icon, active, onSelect }) {
  return (
    <button className={`portal-card panel ${active ? "active" : ""}`} type="button" onClick={onSelect}>
      <div className="portal-card-icon">
        <Icon size={20} />
      </div>
      <h3>{title}</h3>
      <p>{detail}</p>
    </button>
  );
}

function PortalDashboard({ activeRole, setActiveRole, onSignOut }) {
  const copy = roleCopy[activeRole.id];
  const Icon = activeRole.icon;
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedModule, setSelectedModule] = useState(activeRole.modules[0]);
  const [portalNotice, setPortalNotice] = useState(`${copy.greeting} connected`);
  const actionModules = useMemo(() => {
    const icons = [ClipboardList, FileSignature, WalletCards, BarChart3, Sparkles, ShieldCheck];
    return activeRole.modules.map((module, index) => ({
      title: module,
      detail: `Connected workspace for ${activeRole.label.toLowerCase()} teams.`,
      icon: icons[index % icons.length],
    }));
  }, [activeRole]);
  const visibleModules = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return actionModules;
    return actionModules.filter((module) => `${module.title} ${module.detail}`.toLowerCase().includes(query));
  }, [actionModules, searchQuery]);

  useEffect(() => {
    setSearchQuery("");
    setSelectedModule(activeRole.modules[0]);
    setPortalNotice(`${roleCopy[activeRole.id].greeting} connected`);
  }, [activeRole]);

  return (
    <motion.section className="portal-shell" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <PortalHeader
        activeRole={activeRole}
        onSignOut={onSignOut}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onNotify={() => setPortalNotice(`${copy.greeting}: 3 priority updates reviewed`)}
      />
      <RoleTabs activeRole={activeRole} onChange={setActiveRole} />

      <section className="portal-hero panel">
        <div>
          <span className="eyebrow">{copy.greeting}</span>
          <h1>{copy.headline}</h1>
          <p>{copy.intro}</p>
          <div className="hero-actions">
            <button className="primary-button" type="button" onClick={() => setPortalNotice(`${copy.cta} is ready`)}>
              <Icon size={18} />
              {copy.cta}
            </button>
            <button className="secondary-button" type="button" onClick={() => setPortalNotice(`Invite prepared for ${activeRole.label.toLowerCase()} collaborators`)}>
              <Mail size={17} />
              Invite teammate
            </button>
          </div>
        </div>
        <aside className="portal-brief">
          <span>AI Brief</span>
          <strong>{copy.spotlight}</strong>
          <div className="brief-row">
            <CheckCircle2 size={17} />
            <p>{activeRole.stats.join(" | ")}</p>
          </div>
        </aside>
      </section>

      <MetricStrip activeRole={activeRole} />

      <section className="portal-grid">
        <div className="module-panel panel">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Workspace</span>
              <h2>{activeRole.label} tools</h2>
            </div>
            <PanelLeft size={20} />
          </div>
          <div className="portal-card-grid">
            {visibleModules.map((module) => (
              <PortalModuleCard
                {...module}
                active={module.title === selectedModule}
                onSelect={() => {
                  setSelectedModule(module.title);
                  setPortalNotice(`${module.title} opened in ${copy.greeting}`);
                }}
                key={module.title}
              />
            ))}
            {visibleModules.length === 0 && <p className="empty-state">No tools match "{searchQuery}".</p>}
          </div>
        </div>

        <div className="side-stack">
          <section className="panel module-detail">
            <div className="section-heading compact">
              <div>
                <span className="eyebrow">Active workspace</span>
                <h2>{selectedModule}</h2>
              </div>
              <Sparkles size={20} />
            </div>
            <p>{portalNotice}</p>
          </section>

          <section className="panel action-queue">
            <div className="section-heading compact">
              <div>
                <span className="eyebrow">Next actions</span>
                <h2>Today</h2>
              </div>
              <CalendarDays size={20} />
            </div>
            {copy.next.map((item, index) => (
              <article className="queue-item" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{item}</strong>
              </article>
            ))}
          </section>

          <section className="panel event-feed">
            <div className="section-heading compact">
              <div>
                <span className="eyebrow">Platform feed</span>
                <h2>Live status</h2>
              </div>
              <Building2 size={20} />
            </div>
            {liveTimeline.slice(0, 4).map((item) => (
              <article className="feed-item" key={`${item.time}-${item.title}`}>
                <time>{item.time}</time>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.meta}</span>
                </div>
              </article>
            ))}
          </section>
        </div>
      </section>
    </motion.section>
  );
}

function App() {
  const [bootComplete, setBootComplete] = useState(false);
  const [authMode, setAuthMode] = useState("signin");
  const [selectedRole, setSelectedRole] = useState(roles[1]);
  const [activeRole, setActiveRole] = useState(null);

  useEffect(() => {
    if (!bootComplete) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".panel", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.035, ease: "power3.out" });
    });
    return () => ctx.revert();
  }, [bootComplete, activeRole]);

  return (
    <main className="app-shell">
      <div className="ambient-bg" aria-hidden="true" />
      {!activeRole ? (
        <AuthScreen authMode={authMode} setAuthMode={setAuthMode} selectedRole={selectedRole} setSelectedRole={setSelectedRole} onEnter={setActiveRole} />
      ) : (
        <PortalDashboard activeRole={activeRole} setActiveRole={setActiveRole} onSignOut={() => setActiveRole(null)} />
      )}
      <AnimatePresence>{!bootComplete && <SplashExperience onComplete={() => setBootComplete(true)} />}</AnimatePresence>
    </main>
  );
}

export default App;
