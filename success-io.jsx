import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Features", "How It Works", "Schools", "Pricing", "About", "Contact"];

const FEATURES = [
  { icon: "🤖", title: "AI Study Coach", desc: "Personalized coaching sessions that adapt to each student's learning style, pace, and goals in real time." },
  { icon: "📅", title: "Assignment Planning", desc: "Smart scheduling breaks big projects into manageable tasks with deadlines, reminders, and progress tracking." },
  { icon: "🎯", title: "Career Exploration", desc: "Matches student interests and strengths to potential career paths with guided exploration and skill-building plans." },
  { icon: "🎓", title: "College Readiness", desc: "Tracks GPA, test prep, extracurriculars, and application timelines to keep students on course for college." },
  { icon: "🏆", title: "Goal Tracking", desc: "Students set short and long-term goals; the AI tracks progress and adjusts recommendations accordingly." },
  { icon: "🚨", title: "Early Risk Detection", desc: "Flags at-risk students based on attendance trends, grade drops, and disengagement signals before they fall behind." },
  { icon: "📊", title: "Teacher Dashboard", desc: "Real-time class-wide insights, individual student snapshots, and intervention alerts — all in one view." },
  { icon: "📬", title: "Parent Progress Reports", desc: "Weekly summaries and milestone updates keep families informed and engaged in their child's academic journey." },
];

const STEPS = [
  { n: "01", title: "Connect student data", body: "Success.io integrates securely with your existing SIS and LMS — grades, attendance, and assignments sync automatically." },
  { n: "02", title: "AI analyzes progress", body: "Our model builds a living profile for each student, spotting patterns, strengths, and risk signals across every subject." },
  { n: "03", title: "Personalized plans generated", body: "Each student receives a tailored academic roadmap with daily coaching nudges, study plans, and goal milestones." },
  { n: "04", title: "Educators get actionable insights", body: "Teachers and counselors see dashboards and alerts that surface exactly which students need attention and why." },
];

const BENEFITS = [
  {
    audience: "Students",
    icon: "👩‍🎓",
    items: ["Personalized learning paths", "Better grades, less stress", "Built-in time management", "Early career exploration"],
  },
  {
    audience: "Teachers",
    icon: "👩‍🏫",
    items: ["Spot struggling students early", "Save hours on manual tracking", "Data-driven lesson planning", "Automated progress reports"],
  },
  {
    audience: "Administrators",
    icon: "🏫",
    items: ["School-wide analytics at a glance", "Measurable outcome improvements", "Smarter intervention planning", "District-level benchmarking"],
  },
];

const PLANS = [
  {
    name: "Starter",
    tag: "Small schools",
    desc: "Everything a single school needs to launch AI coaching and start seeing results.",
    features: ["Up to 500 students", "AI Study Coach", "Teacher Dashboard", "Email support", "Parent reports"],
  },
  {
    name: "Professional",
    tag: "Growing districts",
    featured: true,
    desc: "Expanded tools for multi-school districts with advanced analytics and integrations.",
    features: ["Up to 5,000 students", "Everything in Starter", "Early Risk Detection", "LMS & SIS integrations", "Priority support", "Custom goal templates"],
  },
  {
    name: "Enterprise",
    tag: "Large districts",
    desc: "Full-scale deployment with white-glove onboarding, custom workflows, and dedicated support.",
    features: ["Unlimited students", "Everything in Professional", "Custom AI model tuning", "Dedicated success manager", "SSO & advanced security", "SLA guarantee"],
  },
];

const TESTIMONIALS = [
  {
    quote: "Since piloting Success.io, our counselors can actually focus on students who need them most. The early alerts alone have been a game-changer.",
    name: "Dr. Maria Santos",
    role: "Principal, Lincoln Middle School",
    initials: "MS",
    color: "#2563EB",
  },
  {
    quote: "I never knew what to do after high school. My AI coach helped me find out I love environmental science — now I have a plan.",
    name: "Jordan T.",
    role: "10th Grade Student",
    initials: "JT",
    color: "#7C3AED",
  },
  {
    quote: "The teacher dashboard is something I didn't know I needed. Seeing every student's trajectory in one view saves me hours every week.",
    name: "Mr. David Okafor",
    role: "Math Teacher, Roosevelt High",
    initials: "DO",
    color: "#059669",
  },
];

const FAQS = [
  {
    q: "How does Success.io protect student data?",
    a: "We are FERPA and COPPA compliant. All student data is encrypted at rest and in transit, stored in U.S.-based servers, and never sold or used for advertising. Schools retain full data ownership.",
  },
  {
    q: "How accurate is the AI?",
    a: "Our models are trained on de-identified academic datasets and validated by educators. Recommendations are reviewed continuously, and teachers always have full context before acting on an alert.",
  },
  {
    q: "Does it integrate with our LMS and SIS?",
    a: "Yes. Success.io connects with Canvas, Google Classroom, Schoology, PowerSchool, Infinite Campus, and more via secure API. Setup typically takes under a day.",
  },
  {
    q: "How is pricing structured?",
    a: "Pricing is based on enrollment size and the features your district needs. Contact our team for a custom quote — we offer multi-year discounts and non-profit rates.",
  },
  {
    q: "Can we run a pilot before committing?",
    a: "Absolutely. We offer a free 60-day pilot for qualifying schools, including onboarding, training, and a dedicated success manager to help you measure impact.",
  },
];

const STATS = [
  { value: "1 : 491", label: "Average counselor-to-student ratio in U.S. public schools" },
  { value: "30%", label: "Of students report feeling academically lost with no personalized guidance" },
  { value: "60%", label: "Of teachers say identifying at-risk students is their biggest challenge" },
];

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
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function Nav({ active, setSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(255,255,255,0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid #E5E7EB" : "none",
      transition: "all 0.3s ease",
      padding: "0 24px",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", height: 68, gap: 32 }}>
        <span style={{ fontWeight: 800, fontSize: 22, background: "linear-gradient(135deg, #2563EB, #7C3AED)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", cursor: "pointer", letterSpacing: "-0.5px" }}
          onClick={() => setSection("home")}>
          Success.io
        </span>
        <div style={{ display: "flex", gap: 8, flex: 1, justifyContent: "center" }} className="nav-links">
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => setSection(l.toLowerCase().replace(/ /g, "-"))}
              style={{
                background: "none", border: "none", cursor: "pointer", padding: "8px 14px",
                fontSize: 14, fontWeight: 500, borderRadius: 8, color: active === l.toLowerCase().replace(/ /g, "-") ? "#2563EB" : "#374151",
                transition: "all 0.15s",
              }}
              onMouseEnter={e => { if (active !== l.toLowerCase().replace(/ /g, "-")) e.target.style.color = "#2563EB"; }}
              onMouseLeave={e => { if (active !== l.toLowerCase().replace(/ /g, "-")) e.target.style.color = "#374151"; }}
            >{l}</button>
          ))}
        </div>
        <button onClick={() => setSection("contact")} style={{
          background: "linear-gradient(135deg, #2563EB, #7C3AED)", color: "#fff",
          border: "none", borderRadius: 10, padding: "10px 22px",
          fontSize: 14, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap",
          transition: "opacity 0.2s",
        }}
          onMouseEnter={e => e.target.style.opacity = 0.88}
          onMouseLeave={e => e.target.style.opacity = 1}
        >Request a Demo</button>
      </div>
    </nav>
  );
}

function HeroIllustration() {
  const msgs = [
    { from: "ai", text: "Hi Jordan! Your Algebra quiz is tomorrow. Want to review the 3 topics you struggled with last week?" },
    { from: "user", text: "Yes please! I keep forgetting how to factor quadratics." },
    { from: "ai", text: "No worries — let's fix that in 15 minutes. I'll start with a visual breakdown, then give you 5 practice problems." },
  ];
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (shown < msgs.length) {
      const t = setTimeout(() => setShown(s => s + 1), shown === 0 ? 600 : 1400);
      return () => clearTimeout(t);
    }
  }, [shown]);
  return (
    <div style={{
      background: "#fff", borderRadius: 20, border: "1px solid #E5E7EB",
      boxShadow: "0 20px 60px rgba(37,99,235,0.12), 0 4px 16px rgba(0,0,0,0.06)",
      overflow: "hidden", width: "100%", maxWidth: 420,
    }}>
      <div style={{ background: "linear-gradient(135deg, #2563EB, #7C3AED)", padding: "16px 20px", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>✨</div>
        <div>
          <div style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>Alex — Your AI Coach</div>
          <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 12 }}>Online now</div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
          {["#FF5F57", "#FEBC2E", "#28C840"].map(c => <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />)}
        </div>
      </div>
      <div style={{ padding: "20px 16px", minHeight: 220, display: "flex", flexDirection: "column", gap: 12 }}>
        {msgs.slice(0, shown).map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.from === "ai" ? "flex-start" : "flex-end", animation: "fadeUp 0.3s ease" }}>
            <div style={{
              maxWidth: "82%", padding: "10px 14px", borderRadius: m.from === "ai" ? "4px 16px 16px 16px" : "16px 4px 16px 16px",
              background: m.from === "ai" ? "#F0F4FF" : "linear-gradient(135deg, #2563EB, #7C3AED)",
              color: m.from === "ai" ? "#1E3A5F" : "#fff", fontSize: 13, lineHeight: 1.5, fontWeight: 400,
            }}>{m.text}</div>
          </div>
        ))}
        {shown < msgs.length && (
          <div style={{ display: "flex", gap: 4, padding: "8px 12px", background: "#F0F4FF", borderRadius: "4px 16px 16px 16px", width: "fit-content" }}>
            {[0,1,2].map(i => <div key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: "#2563EB", opacity: 0.6, animation: `bounce 1.2s ${i*0.2}s infinite` }} />)}
          </div>
        )}
      </div>
      <div style={{ padding: "12px 16px", borderTop: "1px solid #F3F4F6", display: "flex", gap: 8 }}>
        <div style={{ flex: 1, background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: 10, padding: "10px 14px", fontSize: 13, color: "#9CA3AF" }}>Ask Alex anything...</div>
        <button style={{ background: "linear-gradient(135deg, #2563EB, #7C3AED)", border: "none", borderRadius: 10, width: 40, height: 40, color: "#fff", fontSize: 18, cursor: "pointer" }}>↑</button>
      </div>
    </div>
  );
}

function Section({ id, children, style = {} }) {
  return <section id={id} style={{ padding: "96px 24px", ...style }}>{children}</section>;
}

function SectionHead({ eyebrow, title, subtitle }) {
  return (
    <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 64px", padding: "0 16px" }}>
      {eyebrow && <div style={{ display: "inline-block", background: "linear-gradient(135deg, #EFF6FF, #F5F3FF)", color: "#2563EB", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", padding: "6px 16px", borderRadius: 100, marginBottom: 20, border: "1px solid #DBEAFE" }}>{eyebrow}</div>}
      <h2 style={{ fontSize: "clamp(28px, 5vw, 42px)", fontWeight: 800, color: "#111827", lineHeight: 1.2, marginBottom: 16, letterSpacing: "-0.5px" }}>{title}</h2>
      {subtitle && <p style={{ fontSize: 18, color: "#6B7280", lineHeight: 1.7 }}>{subtitle}</p>}
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", school: "", email: "", role: "", message: "" });
  const [sent, setSent] = useState(false);
  const update = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  const submit = () => { if (form.name && form.email) setSent(true); };
  const inputStyle = { width: "100%", padding: "12px 16px", border: "1px solid #E5E7EB", borderRadius: 10, fontSize: 14, color: "#111827", background: "#fff", outline: "none", boxSizing: "border-box", fontFamily: "inherit", transition: "border 0.2s" };
  if (sent) return (
    <div style={{ textAlign: "center", padding: "48px 24px" }}>
      <div style={{ fontSize: 56, marginBottom: 16 }}>🎉</div>
      <h3 style={{ fontSize: 24, fontWeight: 700, color: "#111827", marginBottom: 8 }}>Request received!</h3>
      <p style={{ color: "#6B7280", fontSize: 16 }}>Our team will reach out within one business day to schedule your demo.</p>
    </div>
  );
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>Full name *</label>
          <input style={inputStyle} placeholder="Alex Johnson" value={form.name} onChange={update("name")} onFocus={e => e.target.style.border = "1px solid #2563EB"} onBlur={e => e.target.style.border = "1px solid #E5E7EB"} />
        </div>
        <div>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>School or district</label>
          <input style={inputStyle} placeholder="Lincoln Unified School District" value={form.school} onChange={update("school")} onFocus={e => e.target.style.border = "1px solid #2563EB"} onBlur={e => e.target.style.border = "1px solid #E5E7EB"} />
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>Email address *</label>
          <input style={inputStyle} type="email" placeholder="alex@lincoln.edu" value={form.email} onChange={update("email")} onFocus={e => e.target.style.border = "1px solid #2563EB"} onBlur={e => e.target.style.border = "1px solid #E5E7EB"} />
        </div>
        <div>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>Your role</label>
          <select style={{ ...inputStyle, cursor: "pointer" }} value={form.role} onChange={update("role")}>
            <option value="">Select a role...</option>
            <option>Principal / Administrator</option>
            <option>Teacher / Counselor</option>
            <option>District Leader</option>
            <option>Parent</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div>
        <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>Anything else you'd like us to know?</label>
        <textarea style={{ ...inputStyle, minHeight: 120, resize: "vertical" }} placeholder="Tell us about your school, the challenges you're facing, or what you're hoping Success.io can help with." value={form.message} onChange={update("message")} onFocus={e => e.target.style.border = "1px solid #2563EB"} onBlur={e => e.target.style.border = "1px solid #E5E7EB"} />
      </div>
      <button onClick={submit} style={{ background: "linear-gradient(135deg, #2563EB, #7C3AED)", color: "#fff", border: "none", borderRadius: 12, padding: "16px 32px", fontSize: 16, fontWeight: 700, cursor: "pointer", transition: "opacity 0.2s" }} onMouseEnter={e => e.target.style.opacity = 0.88} onMouseLeave={e => e.target.style.opacity = 1}>
        Request my free demo →
      </button>
    </div>
  );
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid #F3F4F6", padding: "20px 0" }}>
      <button onClick={() => setOpen(o => !o)} style={{ width: "100%", textAlign: "left", background: "none", border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, padding: 0 }}>
        <span style={{ fontSize: 16, fontWeight: 600, color: "#111827", lineHeight: 1.4 }}>{q}</span>
        <span style={{ fontSize: 22, color: "#2563EB", fontWeight: 300, transition: "transform 0.2s", transform: open ? "rotate(45deg)" : "none", flexShrink: 0 }}>+</span>
      </button>
      {open && <p style={{ marginTop: 12, fontSize: 15, color: "#6B7280", lineHeight: 1.7, marginBottom: 0 }}>{a}</p>}
    </div>
  );
}

export default function App() {
  const [section, setSection] = useState("home");

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSection = (s) => {
    setSection(s);
    setTimeout(() => scrollTo(s), 50);
  };

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif", background: "#fff", color: "#111827", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes bounce { 0%,80%,100% { transform: translateY(0); } 40% { transform: translateY(-6px); } }
        @keyframes float { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
        .nav-links { display: flex; }
        @media (max-width: 768px) { .nav-links { display: none !important; } }
        @media (max-width: 640px) { .hero-grid { flex-direction: column !important; } .stats-grid { grid-template-columns: 1fr !important; } .features-grid { grid-template-columns: 1fr !important; } .plans-grid { grid-template-columns: 1fr !important; } .benefits-grid { grid-template-columns: 1fr !important; } }
      `}</style>

      <Nav active={section} setSection={handleSection} />

      {/* HERO */}
      <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "120px 24px 80px", background: "linear-gradient(160deg, #F8FAFF 0%, #F5F0FF 50%, #EFF6FF 100%)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%" }}>
          <div className="hero-grid" style={{ display: "flex", alignItems: "center", gap: 64, justifyContent: "space-between" }}>
            <div style={{ flex: "1 1 500px", maxWidth: 580 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.2)", borderRadius: 100, padding: "8px 16px", marginBottom: 28 }}>
                <span style={{ fontSize: 14 }}>✨</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#2563EB" }}>AI-powered academic coaching for every student</span>
              </div>
              <h1 style={{ fontSize: "clamp(36px, 6vw, 58px)", fontWeight: 900, lineHeight: 1.1, letterSpacing: "-1.5px", marginBottom: 24, color: "#0F172A" }}>
                Personalized student success,{" "}
                <span style={{ background: "linear-gradient(135deg, #2563EB, #7C3AED)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>powered by AI.</span>
              </h1>
              <p style={{ fontSize: 19, color: "#4B5563", lineHeight: 1.7, marginBottom: 40, maxWidth: 480 }}>
                Help every student reach their full potential with personalized academic guidance and actionable insights for educators.
              </p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <button onClick={() => handleSection("contact")} style={{ background: "linear-gradient(135deg, #2563EB, #7C3AED)", color: "#fff", border: "none", borderRadius: 12, padding: "16px 32px", fontSize: 16, fontWeight: 700, cursor: "pointer", boxShadow: "0 8px 24px rgba(37,99,235,0.3)", transition: "all 0.2s" }}
                  onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 12px 32px rgba(37,99,235,0.4)"; }}
                  onMouseLeave={e => { e.target.style.transform = "none"; e.target.style.boxShadow = "0 8px 24px rgba(37,99,235,0.3)"; }}>
                  Request a Demo
                </button>
                <button onClick={() => handleSection("how-it-works")} style={{ background: "#fff", color: "#374151", border: "1px solid #E5E7EB", borderRadius: 12, padding: "16px 28px", fontSize: 16, fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={e => { e.target.style.borderColor = "#2563EB"; e.target.style.color = "#2563EB"; }}
                  onMouseLeave={e => { e.target.style.borderColor = "#E5E7EB"; e.target.style.color = "#374151"; }}>
                  See how it works →
                </button>
              </div>
              <div style={{ display: "flex", gap: 32, marginTop: 48 }}>
                {[["500+", "Schools"], ["98%", "Satisfaction"], ["2.3×", "Grade improvement"]].map(([v, l]) => (
                  <div key={l}>
                    <div style={{ fontSize: 26, fontWeight: 800, color: "#111827" }}>{v}</div>
                    <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ flex: "0 1 420px", display: "flex", justifyContent: "center", animation: "float 4s ease-in-out infinite" }}>
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <Section id="schools" style={{ background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn><SectionHead eyebrow="The Challenge" title="Students are falling through the cracks." subtitle="Today's schools are underfunded, understaffed, and overwhelmed — leaving most students without the personalized support they need to thrive." /></FadeIn>
          <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {STATS.map((s, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div style={{ background: "linear-gradient(135deg, #F0F4FF, #F5F0FF)", border: "1px solid #E0E7FF", borderRadius: 20, padding: "40px 32px", textAlign: "center" }}>
                  <div style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 900, background: "linear-gradient(135deg, #2563EB, #7C3AED)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 12, letterSpacing: "-1px" }}>{s.value}</div>
                  <div style={{ fontSize: 15, color: "#4B5563", lineHeight: 1.6 }}>{s.label}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      {/* HOW IT WORKS */}
      <Section id="how-it-works" style={{ background: "#F8FAFF" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn><SectionHead eyebrow="How It Works" title="Up and running in days, not months." subtitle="Success.io connects to your existing systems and starts delivering personalized insights almost immediately." /></FadeIn>
          <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            {STEPS.map((s, i) => (
              <FadeIn key={i} delay={i * 80}>
                <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 20, padding: "36px 28px", position: "relative", transition: "all 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 8px 32px rgba(37,99,235,0.12)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "none"; }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: "#2563EB", letterSpacing: "0.1em", marginBottom: 16, background: "#EFF6FF", display: "inline-block", padding: "4px 12px", borderRadius: 100 }}>STEP {s.n}</div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: "#111827", marginBottom: 12, lineHeight: 1.3 }}>{s.title}</h3>
                  <p style={{ fontSize: 14, color: "#6B7280", lineHeight: 1.7 }}>{s.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      {/* FEATURES */}
      <Section id="features" style={{ background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn><SectionHead eyebrow="Features" title="Everything students and educators need." subtitle="A complete platform that works for everyone — from first-year students to school administrators." /></FadeIn>
          <div className="features-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
            {FEATURES.map((f, i) => (
              <FadeIn key={i} delay={(i % 4) * 60}>
                <div style={{ background: "#FAFAFA", border: "1px solid #F3F4F6", borderRadius: 16, padding: "28px 24px", transition: "all 0.2s", cursor: "default" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#F0F4FF"; e.currentTarget.style.borderColor = "#BFDBFE"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "#FAFAFA"; e.currentTarget.style.borderColor = "#F3F4F6"; e.currentTarget.style.transform = "none"; }}>
                  <div style={{ fontSize: 32, marginBottom: 14 }}>{f.icon}</div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: "#111827", marginBottom: 8 }}>{f.title}</h3>
                  <p style={{ fontSize: 14, color: "#6B7280", lineHeight: 1.6 }}>{f.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      {/* BENEFITS */}
      <Section style={{ background: "linear-gradient(160deg, #0F172A 0%, #1E1B4B 100%)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 64px" }}>
              <div style={{ display: "inline-block", background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", padding: "6px 16px", borderRadius: 100, marginBottom: 20 }}>Benefits</div>
              <h2 style={{ fontSize: "clamp(28px, 5vw, 42px)", fontWeight: 800, color: "#fff", lineHeight: 1.2, marginBottom: 16, letterSpacing: "-0.5px" }}>Built for everyone in the building.</h2>
              <p style={{ fontSize: 18, color: "rgba(255,255,255,0.6)", lineHeight: 1.7 }}>Success.io creates value for every stakeholder — from the student in the front row to the superintendent's office.</p>
            </div>
          </FadeIn>
          <div className="benefits-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {BENEFITS.map((b, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 20, padding: "40px 32px" }}>
                  <div style={{ fontSize: 40, marginBottom: 16 }}>{b.icon}</div>
                  <h3 style={{ fontSize: 22, fontWeight: 700, color: "#fff", marginBottom: 24 }}>For {b.audience}</h3>
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                    {b.items.map((item, j) => (
                      <li key={j} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 15, color: "rgba(255,255,255,0.75)", lineHeight: 1.5 }}>
                        <span style={{ color: "#60A5FA", fontWeight: 700, flexShrink: 0, marginTop: 1 }}>✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <Section style={{ background: "#F8FAFF" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn><SectionHead eyebrow="Testimonials" title="Trusted by educators and students." subtitle="Don't take our word for it — hear from the people who use Success.io every day." /></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {TESTIMONIALS.map((t, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 20, padding: "36px 32px", display: "flex", flexDirection: "column", gap: 24 }}>
                  <div style={{ display: "flex", gap: 4 }}>
                    {[...Array(5)].map((_, j) => <span key={j} style={{ color: "#F59E0B", fontSize: 16 }}>★</span>)}
                  </div>
                  <p style={{ fontSize: 16, color: "#374151", lineHeight: 1.7, flex: 1, fontStyle: "italic" }}>"{t.quote}"</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 44, height: 44, borderRadius: "50%", background: t.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14, flexShrink: 0 }}>{t.initials}</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: "#111827" }}>{t.name}</div>
                      <div style={{ fontSize: 13, color: "#6B7280" }}>{t.role}</div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      {/* PRICING */}
      <Section id="pricing" style={{ background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn><SectionHead eyebrow="Pricing" title="Plans that scale with your district." subtitle="Whether you're a single school just starting out or a large district running thousands of students, we have a plan for you." /></FadeIn>
          <div className="plans-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, alignItems: "start" }}>
            {PLANS.map((p, i) => (
              <FadeIn key={i} delay={i * 80}>
                <div style={{ background: p.featured ? "linear-gradient(160deg, #0F172A, #1E1B4B)" : "#FAFAFA", border: p.featured ? "2px solid #4F46E5" : "1px solid #E5E7EB", borderRadius: 20, padding: "36px 28px", position: "relative" }}>
                  {p.featured && <div style={{ position: "absolute", top: -1, left: "50%", transform: "translateX(-50%)", background: "linear-gradient(135deg, #2563EB, #7C3AED)", color: "#fff", fontSize: 11, fontWeight: 700, padding: "5px 16px", borderRadius: "0 0 12px 12px", letterSpacing: "0.06em" }}>MOST POPULAR</div>}
                  <div style={{ marginTop: p.featured ? 8 : 0 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: p.featured ? "rgba(255,255,255,0.5)" : "#9CA3AF", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>{p.tag}</div>
                    <h3 style={{ fontSize: 26, fontWeight: 800, color: p.featured ? "#fff" : "#111827", marginBottom: 12 }}>{p.name}</h3>
                    <p style={{ fontSize: 14, color: p.featured ? "rgba(255,255,255,0.65)" : "#6B7280", lineHeight: 1.6, marginBottom: 28 }}>{p.desc}</p>
                    <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10, marginBottom: 32 }}>
                      {p.features.map((f, j) => (
                        <li key={j} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: p.featured ? "rgba(255,255,255,0.8)" : "#374151" }}>
                          <span style={{ color: p.featured ? "#60A5FA" : "#2563EB", fontWeight: 700, flexShrink: 0 }}>✓</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <button onClick={() => handleSection("contact")} style={{ width: "100%", background: p.featured ? "linear-gradient(135deg, #2563EB, #7C3AED)" : "#fff", color: p.featured ? "#fff" : "#111827", border: p.featured ? "none" : "1px solid #E5E7EB", borderRadius: 12, padding: "14px", fontSize: 15, fontWeight: 700, cursor: "pointer", transition: "all 0.2s" }}
                      onMouseEnter={e => { e.target.style.opacity = 0.88; }}
                      onMouseLeave={e => { e.target.style.opacity = 1; }}>
                      Contact Sales
                    </button>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section style={{ background: "#F8FAFF" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <FadeIn><SectionHead eyebrow="FAQ" title="Questions we hear often." subtitle="Can't find what you're looking for? Our team is happy to answer anything." /></FadeIn>
          <FadeIn>
            <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 20, padding: "8px 32px 24px" }}>
              {FAQS.map((f, i) => <FAQItem key={i} {...f} />)}
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" style={{ background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
            <FadeIn>
              <div>
                <div style={{ display: "inline-block", background: "#EFF6FF", color: "#2563EB", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", padding: "6px 16px", borderRadius: 100, marginBottom: 20 }}>Get Started</div>
                <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 800, color: "#111827", lineHeight: 1.2, marginBottom: 20, letterSpacing: "-0.5px" }}>See Success.io in action.</h2>
                <p style={{ fontSize: 17, color: "#6B7280", lineHeight: 1.7, marginBottom: 40 }}>Request a free demo and we'll show you how Success.io can work for your school within 30 minutes. No commitment, no pressure.</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  {[["📞", "Talk to a real person", "Our team answers within one business day."], ["🎓", "Free 60-day pilot", "Qualifying schools get a full pilot at no cost."], ["🔒", "No contracts to sign upfront", "We earn your trust before we ask for yours."]].map(([icon, title, desc]) => (
                    <div key={title} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                      <div style={{ fontSize: 24, width: 40, height: 40, background: "#F0F4FF", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 15, color: "#111827", marginBottom: 4 }}>{title}</div>
                        <div style={{ fontSize: 14, color: "#6B7280" }}>{desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={100}>
              <div style={{ background: "#F8FAFF", border: "1px solid #E5E7EB", borderRadius: 20, padding: "40px 36px" }}>
                <h3 style={{ fontSize: 22, fontWeight: 700, color: "#111827", marginBottom: 8 }}>Request a free demo</h3>
                <p style={{ fontSize: 14, color: "#6B7280", marginBottom: 28 }}>We'll reach out within one business day.</p>
                <ContactForm />
              </div>
            </FadeIn>
          </div>
        </div>
      </Section>

      {/* CTA BANNER */}
      <section style={{ background: "linear-gradient(135deg, #2563EB, #7C3AED)", padding: "80px 24px", textAlign: "center" }}>
        <FadeIn>
          <div style={{ maxWidth: 600, margin: "0 auto" }}>
            <h2 style={{ fontSize: "clamp(28px, 5vw, 42px)", fontWeight: 800, color: "#fff", lineHeight: 1.2, marginBottom: 16, letterSpacing: "-0.5px" }}>Every student deserves a great coach.</h2>
            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.8)", lineHeight: 1.6, marginBottom: 40 }}>Join hundreds of schools giving every student personalized guidance with Success.io.</p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={() => handleSection("contact")} style={{ background: "#fff", color: "#2563EB", border: "none", borderRadius: 12, padding: "16px 32px", fontSize: 16, fontWeight: 700, cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.target.style.transform = "none"; }}>
                Request a Demo
              </button>
              <button onClick={() => handleSection("how-it-works")} style={{ background: "transparent", color: "#fff", border: "2px solid rgba(255,255,255,0.4)", borderRadius: 12, padding: "16px 28px", fontSize: 16, fontWeight: 600, cursor: "pointer", transition: "border 0.2s" }}
                onMouseEnter={e => e.target.style.borderColor = "rgba(255,255,255,0.8)"}
                onMouseLeave={e => e.target.style.borderColor = "rgba(255,255,255,0.4)"}>
                See how it works
              </button>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* FOOTER */}
      <footer id="about" style={{ background: "#0F172A", color: "rgba(255,255,255,0.6)", padding: "64px 24px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 64 }}>
            <div>
              <div style={{ fontWeight: 800, fontSize: 22, background: "linear-gradient(135deg, #60A5FA, #A78BFA)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 16 }}>Success.io</div>
              <p style={{ fontSize: 14, lineHeight: 1.7, maxWidth: 280, marginBottom: 24 }}>Helping middle and high schools improve student outcomes with AI-powered academic coaching and educator insights.</p>
              <div style={{ display: "flex", gap: 12 }}>
                {["𝕏", "in", "▶"].map(s => <div key={s} style={{ width: 36, height: 36, borderRadius: 8, background: "rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 14, color: "rgba(255,255,255,0.7)", transition: "background 0.2s" }} onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.15)"} onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}>{s}</div>)}
              </div>
            </div>
            {[["Product", ["Features", "How It Works", "Pricing", "Security", "Integrations"]], ["Company", ["About", "Blog", "Careers", "Press", "Contact"]], ["Resources", ["Help Center", "Case Studies", "Webinars", "API Docs", "Status"]]].map(([heading, links]) => (
              <div key={heading}>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, marginBottom: 20 }}>{heading}</div>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                  {links.map(l => <li key={l}><a href="#" style={{ fontSize: 14, color: "rgba(255,255,255,0.55)", textDecoration: "none", transition: "color 0.15s" }} onMouseEnter={e => e.target.style.color = "#fff"} onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.55)"}>{l}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 32, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, fontSize: 13 }}>
            <span>© 2025 Success.io, Inc. All rights reserved.</span>
            <div style={{ display: "flex", gap: 24 }}>
              {["Privacy Policy", "Terms of Service", "FERPA Compliance"].map(l => <a key={l} href="#" style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none" }}>{l}</a>)}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
