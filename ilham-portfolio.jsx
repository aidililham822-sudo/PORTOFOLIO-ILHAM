import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Projects", "Experience", "Contact"];

const SKILLS = [
  { name: "Web Development", level: 80, icon: "⚡" },
  { name: "AI Website Builder", level: 85, icon: "🤖" },
  { name: "HTML / CSS", level: 88, icon: "🎨" },
  { name: "Business Strategy", level: 75, icon: "📈" },
  { name: "Problem Solving", level: 82, icon: "🧩" },
  { name: "Communication", level: 90, icon: "💬" },
];

const EXPERIENCE = [
  {
    role: "Customer Service — Curtain & Interior Products",
    company: "Retail Sales",
    period: "2023 – 2024",
    bullets: [
      "Assisted customers in selecting curtain products based on their needs and preferences",
      "Provided color and design recommendations to enhance customer satisfaction",
      "Sold products and maintained positive client relationships through communicative service",
    ],
  },
  {
    role: "Prakarya — Craft Project",
    company: "SMA Negeri 6 Kota Depok",
    period: "2022 – 2023",
    bullets: [
      "Created aesthetic glass frame crafts as part of school project activities",
      "Assisted in reselling finished products to the school community",
    ],
  },
];

const PROJECTS = [
  {
    title: "Haus Brew Website",
    desc: "A modern landing page for Haus Brew — a premium beverage brand. Built with clean UI, product showcase, and smooth UX designed to convert visitors into customers.",
    tags: ["HTML", "CSS", "JavaScript", "Web Design"],
    link: "https://aididiliham-hausbrew-project-vercel.vercel.app/",
    badge: "LIVE",
    gradient: "from-amber-500 via-orange-600 to-red-700",
  },
];

// Encode the uploaded photo as a URL reference
const PHOTO_URL = "/mnt/user-data/uploads/1000281261.jpg";

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function AnimSection({ children, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"} ${className}`}
    >
      {children}
    </div>
  );
}

function SkillBar({ name, level, icon, delay }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className="mb-6">
      <div className="flex justify-between mb-2 text-sm font-medium text-zinc-300">
        <span className="flex items-center gap-2">{icon} {name}</span>
        <span className="text-cyan-400">{level}%</span>
      </div>
      <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 transition-all duration-1000"
          style={{
            width: inView ? `${level}%` : "0%",
            transitionDelay: `${delay * 100}ms`,
          }}
        />
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.dataset.section);
        });
      },
      { threshold: 0.4 }
    );
    document.querySelectorAll("[data-section]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("aidililham822@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#050508] min-h-screen text-white font-sans overflow-x-hidden">
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; }
        body { font-family: 'DM Sans', sans-serif; background: #050508; }
        h1,h2,h3,.font-display { font-family: 'Syne', sans-serif; }
        ::selection { background: #22d3ee44; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a12; }
        ::-webkit-scrollbar-thumb { background: #22d3ee55; border-radius: 2px; }
        .grid-bg {
          background-image: linear-gradient(rgba(34,211,238,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34,211,238,0.03) 1px, transparent 1px);
          background-size: 60px 60px;
        }
        .glow-cyan { box-shadow: 0 0 30px rgba(34,211,238,0.15); }
        .text-glow { text-shadow: 0 0 40px rgba(34,211,238,0.4); }
        .nav-link { position: relative; }
        .nav-link::after {
          content: ''; position: absolute; bottom: -2px; left: 0;
          width: 0; height: 1px; background: #22d3ee;
          transition: width 0.3s ease;
        }
        .nav-link:hover::after, .nav-link.active::after { width: 100%; }
        .card-hover { transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 20px 60px rgba(34,211,238,0.1); }
        .photo-frame::before {
          content: ''; position: absolute; inset: -1px; border-radius: 20px;
          background: linear-gradient(135deg, #22d3ee, #3b82f6, transparent, transparent);
          z-index: -1;
        }
        @keyframes float {
          0%,100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .float-anim { animation: float 4s ease-in-out infinite; }
        @keyframes pulse-ring {
          0% { box-shadow: 0 0 0 0 rgba(34,211,238,0.3); }
          70% { box-shadow: 0 0 0 20px rgba(34,211,238,0); }
          100% { box-shadow: 0 0 0 0 rgba(34,211,238,0); }
        }
        .pulse-ring { animation: pulse-ring 2.5s ease-out infinite; }
        .tag { backdrop-filter: blur(8px); }
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .mobile-menu { animation: slide-down 0.2s ease; }
        .hero-text-1 { animation: fadeUp 0.8s ease both; animation-delay: 0.1s; }
        .hero-text-2 { animation: fadeUp 0.8s ease both; animation-delay: 0.3s; }
        .hero-text-3 { animation: fadeUp 0.8s ease both; animation-delay: 0.5s; }
        .hero-btns { animation: fadeUp 0.8s ease both; animation-delay: 0.7s; }
        .hero-photo { animation: fadeUp 0.8s ease both; animation-delay: 0.4s; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .noise {
          position: fixed; inset: 0; pointer-events: none; z-index: 0; opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
        }
      `}</style>

      {/* Noise overlay */}
      <div className="noise" />

      {/* Grid background */}
      <div className="fixed inset-0 grid-bg pointer-events-none z-0" />

      {/* Ambient glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none z-0" />

      {/* NAVBAR */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#050508]/90 backdrop-blur-xl border-b border-zinc-800/50" : ""}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="font-display font-800 text-lg tracking-tight">
            <span className="text-white">ILHAM</span>
            <span className="text-cyan-400">.</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link.toLowerCase())}
                className={`nav-link text-sm font-medium transition-colors duration-200 ${activeSection === link ? "text-cyan-400 active" : "text-zinc-400 hover:text-white"}`}
              >
                {link}
              </button>
            ))}
            <a
              href="/mnt/user-data/uploads/CV_Ilham_Aidil.pdf"
              download="CV_Ilham_Aidil.pdf"
              className="ml-2 px-4 py-2 text-xs font-semibold bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-full hover:bg-cyan-500/20 transition-all duration-200 flex items-center gap-1.5"
            >
              ↓ Download CV
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-zinc-400 hover:text-white transition-colors"
          >
            <div className="w-6 h-4 flex flex-col justify-between">
              <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="mobile-menu md:hidden bg-[#0a0a14]/95 backdrop-blur-xl border-t border-zinc-800 px-6 py-6 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link.toLowerCase())}
                className="text-left text-zinc-300 hover:text-cyan-400 font-medium transition-colors"
              >
                {link}
              </button>
            ))}
            <a
              href="/mnt/user-data/uploads/CV_Ilham_Aidil.pdf"
              download
              className="mt-2 px-4 py-2 text-xs font-semibold bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-full text-center hover:bg-cyan-500/20 transition-all"
            >
              ↓ Download CV
            </a>
          </div>
        )}
      </nav>

      {/* ─── HERO ─── */}
      <section
        id="about"
        data-section="About"
        className="relative min-h-screen flex items-center pt-24 pb-20 px-6"
      >
        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 md:gap-8 items-center">
          {/* Left — Text */}
          <div className="order-2 md:order-1">
            <div className="hero-text-1 inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-medium tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 pulse-ring inline-block" />
              Available for Work
            </div>

            <h1 className="hero-text-2 font-display text-5xl md:text-6xl lg:text-7xl font-800 leading-none mb-4">
              <span className="text-white">Ilham</span>
              <br />
              <span className="text-glow text-cyan-400">Aidil</span>
            </h1>

            <p className="hero-text-3 text-zinc-400 text-lg leading-relaxed mb-8 max-w-md">
              Fresh graduate with hands-on experience in <span className="text-zinc-200">customer service</span>, <span className="text-zinc-200">web development</span>, and <span className="text-zinc-200">AI-driven digital solutions</span>. Based in Depok, Indonesia.
            </p>

            <div className="hero-btns flex flex-wrap gap-3">
              <button
                onClick={() => scrollTo("contact")}
                className="px-6 py-3 bg-cyan-500 text-black text-sm font-semibold rounded-full hover:bg-cyan-400 transition-all duration-200 hover:scale-105"
              >
                Hire Me →
              </button>
              <button
                onClick={() => scrollTo("projects")}
                className="px-6 py-3 border border-zinc-700 text-zinc-300 text-sm font-medium rounded-full hover:border-zinc-500 hover:text-white transition-all duration-200"
              >
                See Projects
              </button>
              <a
                href="/mnt/user-data/uploads/CV_Ilham_Aidil.pdf"
                download
                className="px-6 py-3 border border-cyan-500/40 text-cyan-400 text-sm font-medium rounded-full hover:bg-cyan-500/10 transition-all duration-200"
              >
                ↓ CV
              </a>
            </div>

            {/* Stats */}
            <div className="mt-12 flex gap-8">
              {[
                { n: "2024", label: "Graduate" },
                { n: "6+", label: "Soft Skills" },
                { n: "1", label: "Live Project" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-display text-2xl font-700 text-white">{s.n}</div>
                  <div className="text-xs text-zinc-500 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Photo */}
          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative float-anim">
              {/* Glow ring */}
              <div className="absolute -inset-4 rounded-[28px] bg-gradient-to-br from-cyan-500/20 via-blue-600/10 to-transparent blur-2xl" />
              {/* Frame */}
              <div className="photo-frame relative w-64 h-80 md:w-72 md:h-96 rounded-[20px] overflow-hidden border border-zinc-700/50 glow-cyan">
                <img
                  src={PHOTO_URL}
                  alt="Ilham Aidil"
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "flex";
                  }}
                />
                {/* Fallback */}
                <div className="hidden w-full h-full items-center justify-center bg-zinc-900 text-6xl">👤</div>
                {/* Overlay gradient bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050508]/60 via-transparent to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-3 -right-3 bg-[#0d1117] border border-zinc-700 rounded-xl px-3 py-2 text-xs font-medium text-zinc-300 backdrop-blur-sm">
                <span className="text-cyan-400">📍</span> Depok, ID
              </div>
              {/* Top badge */}
              <div className="absolute -top-3 -left-3 bg-cyan-500 text-black rounded-xl px-3 py-1.5 text-xs font-bold tracking-wide">
                2026 ✦
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SKILLS ─── */}
      <section
        id="skills"
        data-section="Skills"
        className="relative py-24 px-6"
      >
        <div className="max-w-6xl mx-auto">
          <AnimSection>
            <div className="mb-16">
              <div className="text-cyan-400 text-xs tracking-widest uppercase mb-3 font-medium">What I Do</div>
              <h2 className="font-display text-4xl md:text-5xl font-700 text-white">Skills & Expertise</h2>
            </div>
          </AnimSection>

          <div className="grid md:grid-cols-2 gap-x-16 gap-y-2">
            {SKILLS.map((skill, i) => (
              <SkillBar key={skill.name} {...skill} delay={i} />
            ))}
          </div>

          {/* Soft skills pills */}
          <AnimSection className="mt-12">
            <div className="flex flex-wrap gap-3">
              {["Analisis & Observasi", "Team Work", "Adaptasi Cepat", "Komunikasi", "Pelayanan Pelanggan", "Bahasa Indonesia", "English (Basic)"].map((s) => (
                <span
                  key={s}
                  className="tag px-4 py-2 rounded-full bg-zinc-800/60 border border-zinc-700/60 text-zinc-300 text-sm hover:border-cyan-500/40 hover:text-cyan-300 transition-colors cursor-default"
                >
                  {s}
                </span>
              ))}
            </div>
          </AnimSection>
        </div>
      </section>

      {/* ─── PROJECTS ─── */}
      <section
        id="projects"
        data-section="Projects"
        className="relative py-24 px-6"
      >
        <div className="max-w-6xl mx-auto">
          <AnimSection>
            <div className="mb-16">
              <div className="text-cyan-400 text-xs tracking-widest uppercase mb-3 font-medium">Work</div>
              <h2 className="font-display text-4xl md:text-5xl font-700 text-white">Featured Projects</h2>
            </div>
          </AnimSection>

          {PROJECTS.map((proj, i) => (
            <AnimSection key={i}>
              <div className="card-hover group relative rounded-2xl border border-zinc-800 bg-[#0a0a14]/80 overflow-hidden">
                {/* Top gradient bar */}
                <div className={`h-1 bg-gradient-to-r ${proj.gradient}`} />

                <div className="p-8 md:p-10">
                  <div className="flex items-start justify-between mb-6 gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-2.5 py-0.5 text-xs font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 rounded-full tracking-widest">
                          ● {proj.badge}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl md:text-3xl font-700 text-white">{proj.title}</h3>
                    </div>
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 hover:border-cyan-500 hover:text-cyan-400 hover:scale-110 transition-all duration-200"
                    >
                      ↗
                    </a>
                  </div>

                  <p className="text-zinc-400 leading-relaxed mb-6 max-w-2xl">{proj.desc}</p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {proj.tags.map((t) => (
                      <span key={t} className="tag px-3 py-1 text-xs rounded-full bg-zinc-800/60 border border-zinc-700/50 text-zinc-400">
                        {t}
                      </span>
                    ))}
                  </div>

                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors group"
                  >
                    View Live Project
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </a>
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </section>

      {/* ─── EXPERIENCE ─── */}
      <section
        id="experience"
        data-section="Experience"
        className="relative py-24 px-6"
      >
        <div className="max-w-6xl mx-auto">
          <AnimSection>
            <div className="mb-16">
              <div className="text-cyan-400 text-xs tracking-widest uppercase mb-3 font-medium">Background</div>
              <h2 className="font-display text-4xl md:text-5xl font-700 text-white">Experience</h2>
            </div>
          </AnimSection>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-[140px] top-0 bottom-0 w-px bg-zinc-800" />

            {EXPERIENCE.map((exp, i) => (
              <AnimSection key={i} className="mb-12">
                <div className="md:grid md:grid-cols-[140px_1fr] gap-8 items-start">
                  {/* Period */}
                  <div className="text-right text-xs text-zinc-500 pt-1 mb-3 md:mb-0 shrink-0">
                    {exp.period}
                  </div>

                  {/* Content */}
                  <div className="relative md:pl-10">
                    {/* Dot */}
                    <div className="hidden md:block absolute -left-[13px] top-1.5 w-3 h-3 rounded-full border-2 border-cyan-500 bg-[#050508]" />

                    <div className="rounded-xl border border-zinc-800 bg-[#0a0a14]/60 p-6 card-hover">
                      <h3 className="font-display text-lg font-600 text-white mb-1">{exp.role}</h3>
                      <div className="text-cyan-400 text-sm mb-4">{exp.company}</div>
                      <ul className="space-y-2">
                        {exp.bullets.map((b, j) => (
                          <li key={j} className="text-zinc-400 text-sm flex items-start gap-2">
                            <span className="text-cyan-500 mt-1 shrink-0">▸</span>
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </AnimSection>
            ))}

            {/* Education */}
            <AnimSection className="mb-12">
              <div className="md:grid md:grid-cols-[140px_1fr] gap-8 items-start">
                <div className="text-right text-xs text-zinc-500 pt-1 mb-3 md:mb-0 shrink-0">
                  2024/25
                </div>
                <div className="relative md:pl-10">
                  <div className="hidden md:block absolute -left-[13px] top-1.5 w-3 h-3 rounded-full border-2 border-blue-400 bg-[#050508]" />
                  <div className="rounded-xl border border-zinc-800 bg-[#0a0a14]/60 p-6 card-hover">
                    <div className="text-xs text-blue-400 mb-1 font-medium tracking-widest uppercase">Education</div>
                    <h3 className="font-display text-lg font-600 text-white mb-1">SMA Negeri 6 Kota Depok</h3>
                    <div className="text-zinc-400 text-sm">Jurusan IPS — Graduated 2024/25</div>
                  </div>
                </div>
              </div>
            </AnimSection>
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section
        id="contact"
        data-section="Contact"
        className="relative py-24 px-6"
      >
        <div className="max-w-4xl mx-auto">
          <AnimSection>
            <div className="text-center mb-16">
              <div className="text-cyan-400 text-xs tracking-widest uppercase mb-3 font-medium">Get In Touch</div>
              <h2 className="font-display text-4xl md:text-5xl font-700 text-white mb-4">Let's Work Together</h2>
              <p className="text-zinc-400 max-w-md mx-auto">
                Open for job opportunities, freelance projects, or just a conversation. Reach out anytime.
              </p>
            </div>
          </AnimSection>

          <AnimSection>
            <div className="grid md:grid-cols-3 gap-4">
              {/* Email */}
              <button
                onClick={copyEmail}
                className="card-hover group rounded-2xl border border-zinc-800 bg-[#0a0a14]/60 p-6 text-left hover:border-cyan-500/40 transition-all"
              >
                <div className="text-2xl mb-4">✉️</div>
                <div className="text-xs text-zinc-500 uppercase tracking-widest mb-1">Email</div>
                <div className="text-sm text-zinc-300 font-medium break-all">aidililham822@gmail.com</div>
                <div className="mt-3 text-xs text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  {copied ? "✓ Copied!" : "Click to copy"}
                </div>
              </button>

              {/* WhatsApp */}
              <a
                href="https://wa.me/6285187424910"
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover group rounded-2xl border border-zinc-800 bg-[#0a0a14]/60 p-6 text-left hover:border-emerald-500/40 transition-all block"
              >
                <div className="text-2xl mb-4">💬</div>
                <div className="text-xs text-zinc-500 uppercase tracking-widest mb-1">WhatsApp</div>
                <div className="text-sm text-zinc-300 font-medium">085187424910</div>
                <div className="mt-3 text-xs text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  Open Chat →
                </div>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com/__zxiam7"
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover group rounded-2xl border border-zinc-800 bg-[#0a0a14]/60 p-6 text-left hover:border-pink-500/40 transition-all block"
              >
                <div className="text-2xl mb-4">📸</div>
                <div className="text-xs text-zinc-500 uppercase tracking-widest mb-1">Instagram</div>
                <div className="text-sm text-zinc-300 font-medium">@__zxiam7</div>
                <div className="mt-3 text-xs text-pink-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  Follow →
                </div>
              </a>
            </div>

            {/* CTA */}
            <div className="mt-8 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-8 text-center">
              <p className="text-zinc-300 mb-6 text-lg">Ready to collaborate? Download my CV or send a message.</p>
              <div className="flex flex-wrap gap-3 justify-center">
                <a
                  href="/mnt/user-data/uploads/CV_Ilham_Aidil.pdf"
                  download="CV_Ilham_Aidil.pdf"
                  className="px-8 py-3 bg-cyan-500 text-black text-sm font-bold rounded-full hover:bg-cyan-400 hover:scale-105 transition-all duration-200"
                >
                  ↓ Download CV
                </a>
                <a
                  href="mailto:aidililham822@gmail.com"
                  className="px-8 py-3 border border-zinc-600 text-zinc-300 text-sm font-medium rounded-full hover:border-zinc-400 hover:text-white transition-all duration-200"
                >
                  Send Email
                </a>
              </div>
            </div>
          </AnimSection>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-800/60 py-8 px-6 text-center">
        <div className="text-zinc-600 text-sm">
          © 2026 <span className="text-zinc-400">Ilham Aidil</span> — Built with passion
          <span className="text-cyan-500 mx-2">✦</span>
          Depok, Indonesia
        </div>
      </footer>
    </div>
  );
}
