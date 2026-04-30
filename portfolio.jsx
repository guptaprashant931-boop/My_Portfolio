import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Skills", "Projects", "Education", "Contact"];

const SKILLS = [
  { cat: "Languages", items: ["Python", "JavaScript ES6+"], highlight: [0, 1] },
  { cat: "Backend", items: ["Django", "DRF", "FastAPI", "REST APIs", "JWT Auth", "Microservices"], highlight: [0, 1, 2] },
  { cat: "Frontend", items: ["React", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"], highlight: [0] },
  { cat: "Databases", items: ["PostgreSQL", "MySQL", "Oracle SQL"], highlight: [0] },
  { cat: "Tools & DevOps", items: ["Docker", "Docker Compose", "Git", "GitHub", "Postman", "Swagger UI"], highlight: [0, 1] },
  { cat: "Exploring", items: ["AWS", "Celery", "Redis", "Async Tasks"], highlight: [] },
];

const PROJECTS = [
  {
    title: "Blog REST API",
    desc: "A production-ready Blog REST API simulating a real-world backend system with authentication, content management, and user interactions. Built with a focus on performance, security, and developer experience.",
    features: [
      "Custom User model with email-based JWT authentication, access/refresh token rotation & blacklisting",
      "Nested comments via self-referential ForeignKey with max 2-level depth enforced in serializers",
      "Optimised queries using select_related & prefetch_related to prevent N+1 issues",
      "Auto-generated Swagger docs at /api/docs/ using drf-spectacular",
      "Docker Compose + split settings (base/dev/prod) for one-command local setup",
    ],
    stack: ["Python", "Django", "DRF", "PostgreSQL", "JWT", "Docker", "Swagger"],
    link: "https://github.com/guptaprashant931-boop/Blog_api.git",
    accent: "#7C6FE0",
  },
  {
    title: "AI Support Ticket System",
    desc: "A full-stack AI-powered ticket management system with automated priority classification, reducing manual classification effort by ~60%. Built with Django REST Framework, React, and containerized with Docker.",
    features: [
      "6+ REST APIs for ticket creation, filtering, updates & automated prioritization",
      "4-level priority classification logic with multi-category routing for intelligent dispatch",
      "5+ React components using Hooks (useState, useEffect) for real-time UI",
      "Normalized PostgreSQL schema with 6+ relational tables via Django ORM",
      "Fully containerized frontend, backend & DB as independent Docker Compose services",
    ],
    stack: ["Django REST Framework", "React", "PostgreSQL", "Docker", "AI/ML"],
    link: "https://github.com/guptaprashant931-boop/Support_ticket_management_system.git",
    accent: "#4ECDC4",
  },
];

const EDUCATION = [
  {
    title: "B.Tech in Computer Science",
    org: "Hitkarini College of Engineering and Technology, Jabalpur, MP",
    date: "Aug 2021 – Jun 2025",
    desc: "Bachelor of Technology with focus on computer science fundamentals, software engineering, and modern development practices.",
  },
  {
    title: "Python Full Stack Development with Data Analytics",
    org: "PySpiders Institute, Bengaluru, Karnataka",
    date: "2025 – Present",
    desc: "Hands-on training in Python backend development, REST APIs, databases, frontend integration, and data analytics pipelines.",
  },
  {
    title: "12th Board (PCM)",
    org: "Smita Children Academy H.S. School, Jabalpur, MP",
    date: "Jul 2019 – Jun 2021",
    desc: "",
  },
];

function useScrollSpy() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const handler = () => {
      const sections = ["skills", "projects", "education", "contact"];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(id);
          return;
        }
      }
      setActive("");
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return active;
}

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [photoSrc, setPhotoSrc] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);
  const activeSection = useScrollSpy();

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handlePhoto = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => setPhotoSrc(e.target.result);
    reader.readAsDataURL(file);
  };

  const styles = {
    root: {
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      background: "#0A0A0F",
      color: "#F0EEF8",
      minHeight: "100vh",
      overflowX: "hidden",
    },
    nav: {
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "1rem 2rem", display: "flex", justifyContent: "space-between",
      alignItems: "center", background: "rgba(10,10,15,0.88)",
      backdropFilter: "blur(14px)", borderBottom: "1px solid #2A2A38",
    },
    navLogo: {
      fontFamily: "Georgia, serif", fontWeight: 700, fontSize: "1.2rem",
      letterSpacing: "-0.02em", color: "#F0EEF8",
    },
    navLinks: { display: "flex", gap: "2rem" },
    navLink: (active) => ({
      background: "none", border: "none", cursor: "pointer",
      fontFamily: "'DM Mono', monospace", fontSize: "0.8rem",
      letterSpacing: "0.06em", textTransform: "uppercase",
      color: active ? "#4ECDC4" : "#8A8899",
      transition: "color 0.2s", padding: 0,
    }),
    hero: {
      minHeight: "100vh", display: "flex", alignItems: "center",
      padding: "7rem 2rem 4rem", position: "relative", overflow: "hidden",
    },
    heroBg: {
      position: "absolute", inset: 0,
      background: "radial-gradient(ellipse 55% 55% at 75% 50%, rgba(124,111,224,0.09) 0%, transparent 70%), radial-gradient(ellipse 35% 45% at 15% 85%, rgba(78,205,196,0.07) 0%, transparent 60%)",
      pointerEvents: "none",
    },
    heroGrid: {
      position: "absolute", inset: 0,
      backgroundImage: "linear-gradient(#2A2A3820 1px, transparent 1px), linear-gradient(90deg, #2A2A3820 1px, transparent 1px)",
      backgroundSize: "60px 60px", pointerEvents: "none",
    },
    heroInner: {
      maxWidth: 960, margin: "0 auto", position: "relative", zIndex: 1,
      display: "grid", gridTemplateColumns: "1fr auto", gap: "3rem",
      alignItems: "center",
    },
    heroTag: {
      display: "inline-flex", alignItems: "center", gap: "0.5rem",
      background: "#1E1E2E", border: "1px solid #2A2A38",
      borderRadius: 100, padding: "0.3rem 1rem",
      fontFamily: "'DM Mono', monospace", fontSize: "0.72rem",
      color: "#4ECDC4", letterSpacing: "0.05em", marginBottom: "1.75rem",
    },
    dot: {
      width: 7, height: 7, borderRadius: "50%", background: "#4ECDC4",
      animation: "pulse 2s infinite",
    },
    h1: {
      fontFamily: "Georgia, 'Times New Roman', serif",
      fontSize: "clamp(3rem, 6vw, 5rem)", fontWeight: 700,
      lineHeight: 1.0, letterSpacing: "-0.03em", marginBottom: "1.5rem",
    },
    accent: { color: "#7C6FE0" },
    heroDesc: {
      maxWidth: 480, color: "#8A8899", fontSize: "1rem",
      lineHeight: 1.75, marginBottom: "2.5rem",
    },
    ctas: { display: "flex", gap: "1rem", flexWrap: "wrap" },
    btnPrimary: {
      display: "inline-flex", alignItems: "center", gap: "0.5rem",
      padding: "0.75rem 1.75rem", borderRadius: 8, fontSize: "0.9rem",
      fontWeight: 500, background: "#7C6FE0", color: "#fff",
      border: "none", cursor: "pointer", textDecoration: "none",
      transition: "all 0.2s",
    },
    btnOutline: {
      display: "inline-flex", alignItems: "center", gap: "0.5rem",
      padding: "0.75rem 1.75rem", borderRadius: 8, fontSize: "0.9rem",
      fontWeight: 500, background: "transparent", color: "#F0EEF8",
      border: "1px solid #2A2A38", cursor: "pointer", textDecoration: "none",
      transition: "all 0.2s",
    },
    stats: {
      display: "flex", gap: "3rem", marginTop: "4rem",
      paddingTop: "3rem", borderTop: "1px solid #2A2A38",
    },
    statNum: {
      fontFamily: "Georgia, serif", fontSize: "2rem", fontWeight: 700,
    },
    statLabel: {
      fontFamily: "'DM Mono', monospace", fontSize: "0.72rem",
      color: "#8A8899", letterSpacing: "0.05em", marginTop: 4,
    },

    // Photo section
    photoWrap: { display: "flex", flexDirection: "column", alignItems: "center", gap: "0.75rem" },
    photoRing: {
      width: 200, height: 200, borderRadius: "50%",
      border: "2px solid #2A2A38", position: "relative",
      background: "linear-gradient(135deg, #1A1A24, #111118)",
      display: "flex", alignItems: "center", justifyContent: "center",
      overflow: "hidden", cursor: "pointer", transition: "border-color 0.2s",
      flexShrink: 0,
    },
    photoImg: { width: "100%", height: "100%", objectFit: "cover" },
    photoInitials: {
      fontFamily: "Georgia, serif", fontSize: "3rem", fontWeight: 700,
      color: "#7C6FE0", userSelect: "none",
    },
    photoOverlay: {
      position: "absolute", inset: 0, background: "rgba(10,10,15,0.75)",
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", opacity: 0, transition: "opacity 0.2s",
      color: "#4ECDC4", fontSize: "0.75rem",
      fontFamily: "'DM Mono', monospace", letterSpacing: "0.05em", gap: 6,
    },
    photoHint: {
      fontFamily: "'DM Mono', monospace", fontSize: "0.68rem",
      color: "#8A8899", letterSpacing: "0.04em", textAlign: "center",
      maxWidth: 140, lineHeight: 1.4,
    },

    section: (alt) => ({
      padding: "5rem 2rem",
      background: alt ? "#111118" : "#0A0A0F",
    }),
    sectionInner: { maxWidth: 900, margin: "0 auto" },
    sectionTag: {
      fontFamily: "'DM Mono', monospace", fontSize: "0.72rem",
      color: "#7C6FE0", letterSpacing: "0.1em", textTransform: "uppercase",
      marginBottom: "0.75rem",
    },
    h2: {
      fontFamily: "Georgia, serif", fontSize: "2.2rem", fontWeight: 700,
      letterSpacing: "-0.03em",
    },
    divider: {
      width: 40, height: 2,
      background: "linear-gradient(90deg, #7C6FE0, #4ECDC4)",
      marginTop: "0.75rem", borderRadius: 2, marginBottom: "3rem",
    },

    skillsGrid: {
      display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))",
      gap: "1.25rem",
    },
    skillCard: {
      background: "#0A0A0F", border: "1px solid #2A2A38",
      borderRadius: 12, padding: "1.5rem", transition: "border-color 0.2s, transform 0.2s",
    },
    skillCat: {
      fontFamily: "'DM Mono', monospace", fontSize: "0.7rem",
      color: "#4ECDC4", letterSpacing: "0.08em", textTransform: "uppercase",
      marginBottom: "1rem",
    },
    tags: { display: "flex", flexWrap: "wrap", gap: "0.5rem" },
    tag: (hl) => ({
      background: hl ? "rgba(124,111,224,0.08)" : "#1E1E2E",
      color: hl ? "#7C6FE0" : "#8A8899",
      border: `1px solid ${hl ? "rgba(124,111,224,0.3)" : "#2A2A38"}`,
      borderRadius: 6, padding: "0.28rem 0.65rem",
      fontSize: "0.8rem", fontFamily: "'DM Mono', monospace",
    }),

    projectsGrid: { display: "grid", gap: "1.5rem" },
    projectCard: {
      background: "#111118", border: "1px solid #2A2A38",
      borderRadius: 16, padding: "2rem",
      transition: "border-color 0.25s, transform 0.25s",
      position: "relative", overflow: "hidden",
    },
    projectHeader: {
      display: "flex", justifyContent: "space-between",
      alignItems: "flex-start", marginBottom: "1rem", gap: "1rem",
    },
    projectTitle: {
      fontFamily: "Georgia, serif", fontSize: "1.3rem", fontWeight: 700,
      letterSpacing: "-0.02em",
    },
    projectLink: {
      display: "flex", alignItems: "center", gap: "0.4rem",
      color: "#4ECDC4", fontSize: "0.8rem", textDecoration: "none",
      fontFamily: "'DM Mono', monospace", whiteSpace: "nowrap",
      transition: "color 0.2s", flexShrink: 0,
    },
    projectDesc: {
      color: "#8A8899", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "1.25rem",
    },
    features: { display: "flex", flexDirection: "column", gap: "0.45rem", marginBottom: "1.5rem" },
    feature: {
      fontSize: "0.85rem", color: "rgba(240,238,248,0.72)",
      paddingLeft: "1.25rem", position: "relative",
    },
    featureArrow: {
      position: "absolute", left: 0, color: "#7C6FE0", fontSize: "0.75rem", top: 1,
    },

    expCard: {
      background: "#0A0A0F", border: "1px solid #2A2A38",
      borderRadius: 12, padding: "1.75rem", marginBottom: "1.25rem",
    },
    expHeader: {
      display: "flex", justifyContent: "space-between",
      alignItems: "flex-start", marginBottom: "0.4rem",
      flexWrap: "wrap", gap: "0.5rem",
    },
    expTitle: {
      fontFamily: "Georgia, serif", fontSize: "1.1rem", fontWeight: 600,
    },
    expDate: {
      fontFamily: "'DM Mono', monospace", fontSize: "0.72rem",
      color: "#7C6FE0", background: "rgba(124,111,224,0.1)",
      border: "1px solid rgba(124,111,224,0.2)",
      borderRadius: 100, padding: "0.22rem 0.7rem",
    },
    expOrg: { color: "#4ECDC4", fontSize: "0.88rem", marginBottom: "0.6rem" },
    expDesc: { color: "#8A8899", fontSize: "0.87rem", lineHeight: 1.65 },

    contactWrap: {
      background: "#111118", border: "1px solid #2A2A38",
      borderRadius: 20, padding: "3rem", textAlign: "center",
    },
    contactTitle: {
      fontFamily: "Georgia, serif", fontSize: "2rem", fontWeight: 700,
      marginBottom: "0.75rem",
    },
    contactSub: {
      color: "#8A8899", marginBottom: "2rem",
      maxWidth: 400, marginLeft: "auto", marginRight: "auto",
    },
    contactLinks: {
      display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap",
    },
    contactLink: {
      display: "inline-flex", alignItems: "center", gap: "0.6rem",
      padding: "0.7rem 1.4rem", background: "#1E1E2E",
      border: "1px solid #2A2A38", borderRadius: 10,
      textDecoration: "none", color: "#F0EEF8",
      fontSize: "0.85rem", fontFamily: "'DM Mono', monospace",
      transition: "all 0.2s",
    },
    footer: {
      textAlign: "center", padding: "2rem",
      color: "#8A8899", fontSize: "0.78rem",
      fontFamily: "'DM Mono', monospace",
      borderTop: "1px solid #2A2A38",
      background: "#0A0A0F",
    },
  };

  return (
    <div style={styles.root}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=DM+Sans:wght@300;400;500&display=swap');
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.25} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }
        .hero-content > * { animation: fadeUp 0.6s ease both; }
        .skill-card:hover { border-color: #7C6FE0 !important; transform: translateY(-2px); }
        .project-card:hover { border-color: rgba(124,111,224,0.45) !important; transform: translateY(-3px); }
        .photo-ring:hover .photo-overlay { opacity: 1 !important; }
        .photo-ring:hover { border-color: #7C6FE0 !important; }
        .btn-primary:hover { background: #6A5ECC !important; transform: translateY(-1px); }
        .btn-outline:hover { border-color: #7C6FE0 !important; color: #7C6FE0 !important; }
        .contact-link:hover { border-color: #4ECDC4 !important; color: #4ECDC4 !important; transform: translateY(-2px); }
        .project-link:hover { color: #7C6FE0 !important; }
        input[type=file] { display: none; }
      `}</style>

      {/* Nav */}
      <nav style={styles.nav}>
        <div style={styles.navLogo}>PG<span style={styles.accent}>.</span></div>
        <div style={styles.navLinks}>
          {NAV_LINKS.map((n) => (
            <button key={n} style={styles.navLink(activeSection === n.toLowerCase())} onClick={() => scrollTo(n)}>
              {n}
            </button>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroBg} />
        <div style={styles.heroGrid} />
        <div style={{ ...styles.heroInner }} className="hero-inner">
          {/* Left content */}
          <div className="hero-content">
            <div style={styles.heroTag} className="hero-tag">
              <span style={styles.dot} />
              Available for opportunities
            </div>
            <h1 style={styles.h1}>
              <span style={{ display: "block" }}>Prashant</span>
              <span style={{ display: "block", color: "#7C6FE0" }}>Gupta</span>
              <span style={{ display: "block", color: "transparent", WebkitTextStroke: "1px rgba(124,111,224,0.4)" }}>
                Backend Dev
              </span>
            </h1>
            <p style={styles.heroDesc}>
              Results-driven full stack developer with a strong backend focus. Specializing in Python, Django, and FastAPI — building scalable REST APIs, real-time systems, and AI-integrated applications.
            </p>
            <div style={styles.ctas}>
              <a href="#projects" style={styles.btnPrimary} className="btn-primary" onClick={(e) => { e.preventDefault(); scrollTo("projects"); }}>
                View projects ↓
              </a>
              <a href="#contact" style={styles.btnOutline} className="btn-outline" onClick={(e) => { e.preventDefault(); scrollTo("contact"); }}>
                Get in touch
              </a>
            </div>
            <div style={styles.stats}>
              {[["2+", "Projects built"], ["5+", "Tech stacks"], ["B.Tech", "CS, 2025"]].map(([n, l]) => (
                <div key={l}>
                  <div style={styles.statNum}>{n}</div>
                  <div style={styles.statLabel}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Photo */}
          <div style={styles.photoWrap}>
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              onChange={(e) => handlePhoto(e.target.files[0])}
            />
            <div
              style={{
                ...styles.photoRing,
                borderColor: dragOver ? "#7C6FE0" : "#2A2A38",
              }}
              className="photo-ring"
              onClick={() => fileInputRef.current.click()}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); handlePhoto(e.dataTransfer.files[0]); }}
            >
              {photoSrc ? (
                <img src={photoSrc} alt="Prashant Gupta" style={styles.photoImg} />
              ) : (
                <span style={styles.photoInitials}>PG</span>
              )}
              <div style={styles.photoOverlay} className="photo-overlay">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                Upload photo
              </div>
            </div>
            <p style={styles.photoHint}>Click or drag a photo to upload</p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" style={styles.section(true)}>
        <div style={styles.sectionInner}>
          <FadeIn>
            <div style={styles.sectionTag}>// 01 — expertise</div>
            <h2 style={styles.h2}>Technical Skills</h2>
            <div style={styles.divider} />
          </FadeIn>
          <div style={styles.skillsGrid}>
            {SKILLS.map((s, i) => (
              <FadeIn key={s.cat} delay={i * 0.07}>
                <div style={styles.skillCard} className="skill-card">
                  <div style={styles.skillCat}>{s.cat}</div>
                  <div style={styles.tags}>
                    {s.items.map((item, j) => (
                      <span key={item} style={styles.tag(s.highlight.includes(j))}>{item}</span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" style={styles.section(false)}>
        <div style={styles.sectionInner}>
          <FadeIn>
            <div style={styles.sectionTag}>// 02 — work</div>
            <h2 style={styles.h2}>Featured Projects</h2>
            <div style={styles.divider} />
          </FadeIn>
          <div style={styles.projectsGrid}>
            {PROJECTS.map((p, i) => (
              <FadeIn key={p.title} delay={i * 0.1}>
                <div style={styles.projectCard} className="project-card">
                  <div style={styles.projectHeader}>
                    <div style={styles.projectTitle}>{p.title}</div>
                    <a href={p.link} target="_blank" rel="noreferrer" style={styles.projectLink} className="project-link">
                      <GitHubIcon /> GitHub →
                    </a>
                  </div>
                  <p style={styles.projectDesc}>{p.desc}</p>
                  <div style={styles.features}>
                    {p.features.map((f) => (
                      <div key={f} style={styles.feature}>
                        <span style={styles.featureArrow}>→</span>
                        {f}
                      </div>
                    ))}
                  </div>
                  <div style={styles.tags}>
                    {p.stack.map((t, j) => (
                      <span key={t} style={styles.tag(j < 3)}>{t}</span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" style={styles.section(true)}>
        <div style={styles.sectionInner}>
          <FadeIn>
            <div style={styles.sectionTag}>// 03 — background</div>
            <h2 style={styles.h2}>Education & Training</h2>
            <div style={styles.divider} />
          </FadeIn>
          {EDUCATION.map((e, i) => (
            <FadeIn key={e.title} delay={i * 0.1}>
              <div style={styles.expCard}>
                <div style={styles.expHeader}>
                  <div style={styles.expTitle}>{e.title}</div>
                  <div style={styles.expDate}>{e.date}</div>
                </div>
                <div style={styles.expOrg}>{e.org}</div>
                {e.desc && <div style={styles.expDesc}>{e.desc}</div>}
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={styles.section(false)}>
        <div style={styles.sectionInner}>
          <FadeIn>
            <div style={styles.sectionTag}>// 04 — connect</div>
            <h2 style={styles.h2}>Get In Touch</h2>
            <div style={styles.divider} />
          </FadeIn>
          <FadeIn delay={0.1}>
            <div style={styles.contactWrap}>
              <div style={styles.contactTitle}>Let's build something great</div>
              <p style={styles.contactSub}>
                Open to backend developer roles, internships, and freelance projects. Drop me a message!
              </p>
              <div style={styles.contactLinks}>
                <a href="mailto:guptaprashant931@gmail.com" style={styles.contactLink} className="contact-link">
                  <EmailIcon /> guptaprashant931@gmail.com
                </a>
                <a href="tel:8103170556" style={styles.contactLink} className="contact-link">
                  <PhoneIcon /> 8103170556
                </a>
                <a href="https://www.linkedin.com/in/prashant-gupta-632954270" target="_blank" rel="noreferrer" style={styles.contactLink} className="contact-link">
                  <LinkedInIcon /> LinkedIn
                </a>
                <a href="https://github.com/guptaprashant931-boop" target="_blank" rel="noreferrer" style={styles.contactLink} className="contact-link">
                  <GitHubIcon /> GitHub
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <footer style={styles.footer}>
        Designed & built by Prashant Gupta · Bengaluru, KA · 2025
      </footer>
    </div>
  );
}
