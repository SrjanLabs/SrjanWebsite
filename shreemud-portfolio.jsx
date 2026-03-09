import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Experience", "Skills", "Awards", "Work", "Contact"];

const EXPERIENCES = [
  {
    company: "Sportz Interactive",
    role: "Creative Director / Motion Graphics Lead",
    period: "2021 – Present",
    location: "Mumbai, India",
    highlights: [
      "Led creative direction for high-profile sports brands across Asia and the Middle East",
      "Spearheaded motion graphics campaigns reaching 50M+ sports fans globally",
      "Built and mentored a 12-person creative team across illustration, motion & strategy",
      "Delivered broadcast-ready graphics packages for live sporting events",
    ],
  },
  {
    company: "Wiseguys Studios",
    role: "Senior Motion Designer",
    period: "2018 – 2021",
    location: "Bangalore, India",
    highlights: [
      "Conceptualized and animated brand identity films for national campaigns",
      "Collaborated with international agencies on OTT content & commercial spots",
      "Pioneered 2D/3D hybrid animation workflows cutting production time by 30%",
    ],
  },
  {
    company: "N-gage Marketing",
    role: "Motion Graphics Artist",
    period: "2016 – 2018",
    location: "Chennai, India",
    highlights: [
      "Produced motion content for digital campaigns across FMCG clients",
      "Developed character animation and explainer video series",
      "Managed end-to-end post-production for client deliverables",
    ],
  },
];

const SKILLS = [
  { name: "Motion Graphics", level: 97, category: "Craft" },
  { name: "Creative Direction", level: 95, category: "Leadership" },
  { name: "Illustration", level: 90, category: "Craft" },
  { name: "Brand Strategy", level: 85, category: "Strategy" },
  { name: "2D / 3D Animation", level: 92, category: "Craft" },
  { name: "Team Leadership", level: 93, category: "Leadership" },
  { name: "Adobe After Effects", level: 98, category: "Tools" },
  { name: "Adobe Illustrator", level: 95, category: "Tools" },
  { name: "Cinema 4D", level: 80, category: "Tools" },
  { name: "Gen AI Integration", level: 78, category: "Tools" },
];

const PROJECTS = [
  {
    title: "IPL 2024 Broadcast Package",
    category: "Broadcast / Sports",
    desc: "Full broadcast identity system with 120+ animated assets, stingers, and live score overlays for India's biggest cricket tournament.",
    tags: ["After Effects", "Cinema 4D", "Broadcast"],
    color: "#e8623a",
  },
  {
    title: "TATA Motors Brand Film",
    category: "Commercial / Brand",
    desc: "60-second cinematic brand story blending traditional Indian motifs with futuristic automotive narrative for pan-India campaign.",
    tags: ["Motion Graphics", "Illustration", "Brand"],
    color: "#2a7ab5",
  },
  {
    title: "Hotstar Sports Rebrand",
    category: "OTT / Digital",
    desc: "Conceptual rebrand exploration for streaming platform's sports vertical — encompassing UI motion language and promotional collateral.",
    tags: ["UI Motion", "Brand Identity", "OTT"],
    color: "#7b5ea7",
  },
  {
    title: "Asian Games Social Campaign",
    category: "Social / Sports",
    desc: "Multi-format social media motion campaign for Asian Games 2023 — generating 18M impressions across Instagram and YouTube.",
    tags: ["Social Media", "Short-form", "Sports"],
    color: "#d4a532",
  },
];

// SVG Ornamental elements
const LotusIcon = ({ size = 40, color = "#c9a84c" }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <ellipse cx="50" cy="65" rx="8" ry="18" fill={color} opacity="0.9" />
    <ellipse cx="50" cy="65" rx="8" ry="18" fill={color} opacity="0.9" transform="rotate(30 50 50)" />
    <ellipse cx="50" cy="65" rx="8" ry="18" fill={color} opacity="0.9" transform="rotate(60 50 50)" />
    <ellipse cx="50" cy="65" rx="8" ry="18" fill={color} opacity="0.9" transform="rotate(90 50 50)" />
    <ellipse cx="50" cy="65" rx="8" ry="18" fill={color} opacity="0.9" transform="rotate(120 50 50)" />
    <ellipse cx="50" cy="65" rx="8" ry="18" fill={color} opacity="0.9" transform="rotate(150 50 50)" />
    <ellipse cx="50" cy="65" rx="8" ry="18" fill={color} opacity="0.9" transform="rotate(180 50 50)" />
    <ellipse cx="50" cy="65" rx="8" ry="18" fill={color} opacity="0.9" transform="rotate(210 50 50)" />
    <ellipse cx="50" cy="65" rx="8" ry="18" fill={color} opacity="0.9" transform="rotate(240 50 50)" />
    <ellipse cx="50" cy="65" rx="8" ry="18" fill={color} opacity="0.9" transform="rotate(270 50 50)" />
    <ellipse cx="50" cy="65" rx="8" ry="18" fill={color} opacity="0.9" transform="rotate(300 50 50)" />
    <ellipse cx="50" cy="65" rx="8" ry="18" fill={color} opacity="0.9" transform="rotate(330 50 50)" />
    <circle cx="50" cy="50" r="10" fill={color} />
    <circle cx="50" cy="50" r="6" fill="#fff3d6" opacity="0.8" />
  </svg>
);

const Mandala = ({ size = 180, opacity = 0.08 }) => (
  <svg width={size} height={size} viewBox="0 0 200 200" fill="none" style={{ opacity }}>
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
      <g key={deg} transform={`rotate(${deg} 100 100)`}>
        <ellipse cx="100" cy="140" rx="6" ry="24" fill="#c9a84c" />
        <ellipse cx="100" cy="155" rx="3" ry="12" fill="#e8623a" />
      </g>
    ))}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
      <g key={`inner-${deg}`} transform={`rotate(${deg} 100 100)`}>
        <ellipse cx="100" cy="120" rx="4" ry="14" fill="#2a7ab5" />
      </g>
    ))}
    <circle cx="100" cy="100" r="22" fill="none" stroke="#c9a84c" strokeWidth="1.5" />
    <circle cx="100" cy="100" r="14" fill="none" stroke="#c9a84c" strokeWidth="1" />
    <circle cx="100" cy="100" r="7" fill="#c9a84c" />
    <circle cx="100" cy="100" r="3" fill="#fff3d6" />
  </svg>
);

const PeacockFeather = () => (
  <svg width="60" height="160" viewBox="0 0 60 160" fill="none">
    <path d="M30 160 Q28 120 30 80 Q32 120 30 160" fill="#1a5c4a" />
    <path d="M30 80 Q20 60 10 40 Q25 65 30 80" fill="#1a5c4a" />
    <path d="M30 80 Q40 60 50 40 Q35 65 30 80" fill="#1a5c4a" />
    <ellipse cx="30" cy="35" rx="18" ry="28" fill="#0d3d5c" />
    <ellipse cx="30" cy="35" rx="13" ry="20" fill="#1a5c4a" />
    <ellipse cx="30" cy="35" rx="8" ry="13" fill="#2a7ab5" />
    <ellipse cx="30" cy="35" rx="5" ry="8" fill="#0d3d5c" />
    <ellipse cx="30" cy="35" rx="3" ry="5" fill="#c9a84c" />
    <circle cx="30" cy="35" r="2" fill="#fff3d6" />
  </svg>
);

const OrnamentalDivider = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "0 auto", width: "100%", maxWidth: 500 }}>
    <div style={{ flex: 1, height: 1, background: "linear-gradient(to right, transparent, #c9a84c60)" }} />
    <LotusIcon size={28} color="#c9a84c" />
    <div style={{ flex: 1, height: 1, background: "linear-gradient(to left, transparent, #c9a84c60)" }} />
  </div>
);

function useInView(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return visible;
}

function AnimatedSection({ children, style = {} }) {
  const ref = useRef();
  const visible = useInView(ref);
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(40px)",
      transition: "opacity 0.8s ease, transform 0.8s ease",
      ...style,
    }}>
      {children}
    </div>
  );
}

function SkillBar({ name, level, category, delay = 0 }) {
  const ref = useRef();
  const visible = useInView(ref);
  const catColors = { Craft: "#e8623a", Leadership: "#2a7ab5", Strategy: "#7b5ea7", Tools: "#c9a84c" };
  return (
    <div ref={ref} style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, alignItems: "center" }}>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 15, color: "#e8e0d0", letterSpacing: "0.05em" }}>{name}</span>
        <span style={{ fontSize: 11, color: catColors[category] || "#c9a84c", fontFamily: "monospace", letterSpacing: "0.1em" }}>{category}</span>
      </div>
      <div style={{ height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 2, overflow: "hidden" }}>
        <div style={{
          height: "100%",
          width: visible ? `${level}%` : "0%",
          background: `linear-gradient(to right, ${catColors[category] || "#c9a84c"}, ${catColors[category] || "#c9a84c"}88)`,
          borderRadius: 2,
          transition: `width 1.2s ease ${delay + 0.3}s`,
          boxShadow: `0 0 8px ${catColors[category] || "#c9a84c"}88`,
        }} />
      </div>
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) return (
    <div style={{ textAlign: "center", padding: "60px 20px" }}>
      <LotusIcon size={60} color="#c9a84c" />
      <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, color: "#e8e0d0", marginTop: 24 }}>
        Thank you, {form.name}. Your message is received.
      </p>
      <p style={{ color: "#a09070", fontSize: 14, marginTop: 8 }}>I'll reach out to you shortly at {form.email}.</p>
    </div>
  );

  const inputStyle = {
    width: "100%",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(201,168,76,0.25)",
    borderRadius: 4,
    padding: "14px 16px",
    color: "#e8e0d0",
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 16,
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.3s ease",
  };

  return (
    <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <input name="name" placeholder="Your Name" value={form.name} onChange={handle} required style={inputStyle} />
      <input name="email" type="email" placeholder="Your Email" value={form.email} onChange={handle} required style={inputStyle} />
      <textarea name="message" placeholder="Tell me about your project..." value={form.message} onChange={handle} required rows={5} style={{ ...inputStyle, resize: "vertical" }} />
      <button type="submit" style={{
        background: "linear-gradient(135deg, #c9a84c, #e8623a)",
        border: "none",
        borderRadius: 4,
        padding: "16px 40px",
        color: "#0a1628",
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: 18,
        fontWeight: 700,
        letterSpacing: "0.08em",
        cursor: "pointer",
        alignSelf: "flex-start",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
        onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 30px rgba(201,168,76,0.4)"; }}
        onMouseLeave={e => { e.target.style.transform = ""; e.target.style.boxShadow = ""; }}
      >
        Send Message ✦
      </button>
    </form>
  );
}

export default function Portfolio() {
  const [activeNav, setActiveNav] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div style={{
      background: "#060e1c",
      color: "#e8e0d0",
      fontFamily: "'EB Garamond', serif",
      minHeight: "100vh",
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Cinzel:wght@400;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #060e1c; }
        ::-webkit-scrollbar-thumb { background: #c9a84c; border-radius: 2px; }
        @keyframes float { 0%,100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-14px) rotate(5deg); } }
        @keyframes rotateslow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100% { opacity: 0.6; } 50% { opacity: 1; } }
        @keyframes fadeup { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
        @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
        .float-anim { animation: float 6s ease-in-out infinite; }
        .rotate-anim { animation: rotateslow 30s linear infinite; }
        .hero-title { 
          font-family: 'Cinzel', serif;
          background: linear-gradient(135deg, #fff3d6 20%, #c9a84c 50%, #e8623a 80%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite, fadeup 1.2s ease forwards;
        }
        .nav-link { 
          color: #a09070; 
          text-decoration: none; 
          font-family: 'Cinzel', serif;
          font-size: 12px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          transition: color 0.3s;
          cursor: pointer;
        }
        .nav-link:hover { color: #c9a84c; }
        .card-hover { transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .card-hover:hover { transform: translateY(-6px); box-shadow: 0 20px 60px rgba(201,168,76,0.15); }
        .award-pulse { animation: pulse 2.5s ease-in-out infinite; }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "20px 40px",
        background: scrolled ? "rgba(6,14,28,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201,168,76,0.15)" : "none",
        transition: "all 0.4s ease",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ fontFamily: "'Cinzel', serif", fontSize: 14, letterSpacing: "0.3em", color: "#c9a84c" }}>
          श्रीमुद् · DAVE
        </div>
        <div style={{ display: "flex", gap: 36 }}>
          {NAV_LINKS.map(l => (
            <span key={l} className="nav-link" onClick={() => scrollTo(l)}>{l}</span>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "120px 40px 80px",
      }}>
        {/* Bg radial glow */}
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(42,122,181,0.18) 0%, rgba(6,14,28,0) 70%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 50% 40% at 70% 70%, rgba(232,98,58,0.08) 0%, transparent 60%)" }} />

        {/* Floating mandalas */}
        <div style={{ position: "absolute", top: "8%", left: "4%", animation: "rotateslow 40s linear infinite" }}><Mandala size={220} opacity={0.1} /></div>
        <div style={{ position: "absolute", bottom: "10%", right: "3%", animation: "rotateslow 60s linear infinite reverse" }}><Mandala size={280} opacity={0.07} /></div>
        <div style={{ position: "absolute", top: "50%", left: "2%", animation: "float 8s ease-in-out infinite" }}><PeacockFeather /></div>
        <div style={{ position: "absolute", top: "50%", right: "2%", animation: "float 8s ease-in-out 2s infinite", transform: "scaleX(-1)" }}><PeacockFeather /></div>

        {/* Sanskrit ring */}
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", opacity: 0.06 }}>
          <svg width="700" height="700" viewBox="0 0 700 700">
            <defs>
              <path id="circle-path" d="M350,350 m-280,0 a280,280 0 1,1 560,0 a280,280 0 1,1 -560,0" />
            </defs>
            <text style={{ fontFamily: "'Cinzel', serif", fontSize: 18, fill: "#c9a84c", letterSpacing: 12 }}>
              <textPath href="#circle-path">✦ सृजन ✦ रचना ✦ कला ✦ नवाचार ✦ दृष्टि ✦ प्रेरणा ✦ सृजन ✦ रचना ✦ कला ✦ नवाचार</textPath>
            </text>
          </svg>
        </div>

        {/* Hero content */}
        <div style={{ textAlign: "center", position: "relative", zIndex: 2, animation: "fadeup 1s ease forwards" }}>
          <div style={{ marginBottom: 24 }} className="float-anim">
            <LotusIcon size={72} color="#c9a84c" />
          </div>

          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 14, letterSpacing: "0.4em", color: "#c9a84c", marginBottom: 16, textTransform: "uppercase" }}>
            Mumbai, India · Creative Professional
          </p>

          <h1 className="hero-title" style={{ fontSize: "clamp(52px, 9vw, 110px)", fontWeight: 700, lineHeight: 1.05, marginBottom: 16, letterSpacing: "0.02em" }}>
            Shreemud
          </h1>
          <h1 className="hero-title" style={{ fontSize: "clamp(52px, 9vw, 110px)", fontWeight: 300, lineHeight: 1.05, marginBottom: 32, letterSpacing: "0.06em" }}>
            Dave
          </h1>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20, marginBottom: 40 }}>
            <div style={{ height: 1, width: 60, background: "linear-gradient(to right, transparent, #c9a84c)" }} />
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(16px, 2.5vw, 22px)", color: "#b8a880", fontStyle: "italic", letterSpacing: "0.08em" }}>
              Creative Director &amp; Motion Graphics Artist
            </p>
            <div style={{ height: 1, width: 60, background: "linear-gradient(to left, transparent, #c9a84c)" }} />
          </div>

          <p style={{ maxWidth: 560, margin: "0 auto 48px", color: "#7a7060", fontSize: 16, lineHeight: 1.8, fontFamily: "'EB Garamond', serif" }}>
            Bridging the ancient wisdom of Indian aesthetics with the dynamic language of modern motion — crafting visual stories that move, inspire, and endure.
          </p>

          <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => scrollTo("Work")} style={{
              background: "linear-gradient(135deg, #c9a84c, #e8a020)",
              border: "none", borderRadius: 3, padding: "14px 36px",
              fontFamily: "'Cinzel', serif", fontSize: 13, letterSpacing: "0.2em",
              color: "#060e1c", cursor: "pointer", fontWeight: 600,
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
              onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 30px rgba(201,168,76,0.5)"; }}
              onMouseLeave={e => { e.target.style.transform = ""; e.target.style.boxShadow = ""; }}
            >
              View Work
            </button>
            <button onClick={() => scrollTo("Contact")} style={{
              background: "transparent",
              border: "1px solid rgba(201,168,76,0.5)", borderRadius: 3, padding: "14px 36px",
              fontFamily: "'Cinzel', serif", fontSize: 13, letterSpacing: "0.2em",
              color: "#c9a84c", cursor: "pointer",
              transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.target.style.background = "rgba(201,168,76,0.1)"; e.target.style.borderColor = "#c9a84c"; }}
              onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.borderColor = "rgba(201,168,76,0.5)"; }}
            >
              Get In Touch
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", animation: "pulse 2s ease-in-out infinite", textAlign: "center" }}>
          <div style={{ fontFamily: "'Cinzel', serif", fontSize: 10, letterSpacing: "0.3em", color: "#4a4030", marginBottom: 8 }}>SCROLL</div>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, #c9a84c, transparent)", margin: "0 auto" }} />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "120px 40px", maxWidth: 1200, margin: "0 auto" }}>
        <AnimatedSection>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            <div>
              <p style={{ fontFamily: "'Cinzel', serif", fontSize: 11, letterSpacing: "0.4em", color: "#c9a84c", marginBottom: 20, textTransform: "uppercase" }}>About</p>
              <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 400, lineHeight: 1.2, marginBottom: 32, color: "#e8e0d0" }}>
                Where Strategy<br />Meets Soul
              </h2>
              <div style={{ borderLeft: "2px solid #c9a84c", paddingLeft: 24, marginBottom: 32 }}>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontStyle: "italic", color: "#b8a880", lineHeight: 1.7 }}>
                  "Every frame is a canvas. Every second of motion, an opportunity to transport the viewer into a world they've never imagined — yet instantly recognise."
                </p>
              </div>
              <p style={{ color: "#7a7060", fontSize: 16, lineHeight: 1.9, marginBottom: 24 }}>
                With over 8 years crafting motion narratives for sports brands, OTT platforms, and global campaigns, I lead with intention — fusing strategic thinking with artistic instinct rooted in India's rich visual heritage.
              </p>
              <p style={{ color: "#7a7060", fontSize: 16, lineHeight: 1.9, marginBottom: 40 }}>
                From broadcast broadcast identity systems to intimate brand films, my work lives at the intersection of culture, craft, and contemporary storytelling.
              </p>
              <div style={{ display: "flex", gap: 40 }}>
                {[["8+", "Years Experience"], ["50M+", "Audience Reached"], ["12", "Team Members Led"]].map(([num, label]) => (
                  <div key={label}>
                    <div style={{ fontFamily: "'Cinzel', serif", fontSize: 32, color: "#c9a84c", lineHeight: 1 }}>{num}</div>
                    <div style={{ fontSize: 12, color: "#4a4030", letterSpacing: "0.1em", marginTop: 6, fontFamily: "'Cinzel', serif" }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ position: "relative" }}>
              {/* Portrait placeholder with Pichwai frame */}
              <div style={{ position: "relative", display: "inline-block", width: "100%" }}>
                <div style={{
                  width: "100%", aspectRatio: "3/4", maxWidth: 380, margin: "0 auto",
                  background: "linear-gradient(145deg, #0d1e35, #122840)",
                  border: "1px solid rgba(201,168,76,0.3)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  position: "relative", overflow: "hidden",
                }}>
                  {/* Corner ornaments */}
                  {["top-left", "top-right", "bottom-left", "bottom-right"].map((pos) => (
                    <div key={pos} style={{
                      position: "absolute",
                      top: pos.includes("top") ? 12 : "auto",
                      bottom: pos.includes("bottom") ? 12 : "auto",
                      left: pos.includes("left") ? 12 : "auto",
                      right: pos.includes("right") ? 12 : "auto",
                    }}>
                      <LotusIcon size={22} color="#c9a84c" />
                    </div>
                  ))}
                  <div style={{ textAlign: "center", padding: 40 }}>
                    <Mandala size={160} opacity={0.4} />
                    <p style={{ fontFamily: "'Cinzel', serif", fontSize: 11, letterSpacing: "0.3em", color: "#4a4030", marginTop: 16 }}>PORTRAIT</p>
                  </div>
                </div>
                <div style={{ position: "absolute", top: -20, right: -20, opacity: 0.5, animation: "rotateslow 20s linear infinite" }}>
                  <Mandala size={100} opacity={1} />
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* AWARD SPOTLIGHT */}
      <section style={{ padding: "80px 40px", background: "linear-gradient(180deg, rgba(201,168,76,0.04) 0%, transparent 100%)" }}>
        <AnimatedSection>
          <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
            <OrnamentalDivider />
            <div style={{ marginTop: 60, marginBottom: 60 }}>
              <div style={{ display: "inline-block", position: "relative" }}>
                <div style={{
                  border: "1px solid rgba(201,168,76,0.4)",
                  borderRadius: 8, padding: "48px 64px",
                  background: "linear-gradient(145deg, rgba(201,168,76,0.06), rgba(232,98,58,0.04))",
                  position: "relative", overflow: "hidden",
                }}>
                  {/* Glow */}
                  <div className="award-pulse" style={{
                    position: "absolute", inset: -2,
                    background: "linear-gradient(135deg, #c9a84c22, transparent, #e8623a22)",
                    borderRadius: 8, zIndex: 0,
                  }} />
                  <div style={{ position: "relative", zIndex: 1 }}>
                    <div style={{ marginBottom: 16 }} className="float-anim"><LotusIcon size={56} color="#c9a84c" /></div>
                    <p style={{ fontFamily: "'Cinzel', serif", fontSize: 11, letterSpacing: "0.5em", color: "#c9a84c", marginBottom: 16 }}>RECOGNITION · 2026</p>
                    <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(20px, 3.5vw, 34px)", fontWeight: 600, color: "#fff3d6", marginBottom: 12, lineHeight: 1.3 }}>
                      Animation Xpress<br />AVGC-XR 40 Under 40
                    </h3>
                    <p style={{ color: "#7a7060", fontSize: 15, letterSpacing: "0.08em" }}>India's Premier Animation &amp; VFX Industry Award</p>
                  </div>
                </div>
              </div>
            </div>
            <OrnamentalDivider />
          </div>
        </AnimatedSection>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" style={{ padding: "120px 40px", maxWidth: 1000, margin: "0 auto" }}>
        <AnimatedSection>
          <p style={{ fontFamily: "'Cinzel', serif", fontSize: 11, letterSpacing: "0.4em", color: "#c9a84c", marginBottom: 20, textTransform: "uppercase", textAlign: "center" }}>Journey</p>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 400, textAlign: "center", marginBottom: 80, color: "#e8e0d0" }}>
            Professional Experience
          </h2>
        </AnimatedSection>

        <div style={{ position: "relative" }}>
          {/* Timeline line */}
          <div style={{ position: "absolute", left: 24, top: 0, bottom: 0, width: 1, background: "linear-gradient(to bottom, transparent, #c9a84c40, transparent)" }} />

          {EXPERIENCES.map((exp, i) => (
            <AnimatedSection key={i} style={{ marginBottom: 64 }}>
              <div style={{ display: "flex", gap: 48 }}>
                {/* Timeline dot */}
                <div style={{ flexShrink: 0, width: 48, display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#c9a84c", boxShadow: "0 0 16px #c9a84c80", marginTop: 8, zIndex: 1 }} />
                </div>

                <div className="card-hover" style={{
                  flex: 1, background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(201,168,76,0.15)",
                  borderRadius: 6, padding: "32px 36px",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8, flexWrap: "wrap", gap: 12 }}>
                    <div>
                      <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: 18, fontWeight: 600, color: "#e8e0d0", marginBottom: 4 }}>{exp.role}</h3>
                      <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 17, color: "#c9a84c", fontStyle: "italic" }}>{exp.company}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontFamily: "monospace", fontSize: 12, color: "#4a4030", letterSpacing: "0.1em" }}>{exp.period}</div>
                      <div style={{ fontSize: 12, color: "#3a3025", marginTop: 4 }}>{exp.location}</div>
                    </div>
                  </div>
                  <div style={{ width: 40, height: 1, background: "#c9a84c40", margin: "20px 0" }} />
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                    {exp.highlights.map((h, j) => (
                      <li key={j} style={{ display: "flex", gap: 12, color: "#7a7060", fontSize: 15, lineHeight: 1.7 }}>
                        <span style={{ color: "#c9a84c", flexShrink: 0, marginTop: 2 }}>✦</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "120px 40px", background: "rgba(255,255,255,0.015)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <AnimatedSection>
            <p style={{ fontFamily: "'Cinzel', serif", fontSize: 11, letterSpacing: "0.4em", color: "#c9a84c", marginBottom: 20, textTransform: "uppercase", textAlign: "center" }}>Expertise</p>
            <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 400, textAlign: "center", marginBottom: 16, color: "#e8e0d0" }}>
              Skills &amp; Mastery
            </h2>
            <div style={{ textAlign: "center", marginBottom: 72 }}><OrnamentalDivider /></div>
          </AnimatedSection>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 60px" }}>
            {SKILLS.map((s, i) => (
              <SkillBar key={s.name} {...s} delay={i * 0.08} />
            ))}
          </div>

          <AnimatedSection style={{ marginTop: 72 }}>
            <div style={{ display: "flex", justifyContent: "center", gap: 40, flexWrap: "wrap" }}>
              {[["English", "Fluent"], ["Hindi", "Native"], ["Marwari", "Native"]].map(([lang, level]) => (
                <div key={lang} style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "'Cinzel', serif", fontSize: 15, color: "#e8e0d0", marginBottom: 4 }}>{lang}</div>
                  <div style={{ fontSize: 12, color: "#c9a84c", letterSpacing: "0.15em", fontFamily: "'Cinzel', serif" }}>{level}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* AWARDS */}
      <section id="awards" style={{ padding: "120px 40px", maxWidth: 1000, margin: "0 auto" }}>
        <AnimatedSection>
          <p style={{ fontFamily: "'Cinzel', serif", fontSize: 11, letterSpacing: "0.4em", color: "#c9a84c", marginBottom: 20, textTransform: "uppercase", textAlign: "center" }}>Recognition</p>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 400, textAlign: "center", marginBottom: 80, color: "#e8e0d0" }}>
            Awards &amp; Education
          </h2>
        </AnimatedSection>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          {[
            { title: "AVGC-XR 40 Under 40", org: "Animation Xpress", year: "2026", type: "Award", color: "#c9a84c" },
            { title: "B.A in Digital Media", org: "iCAT Chennai", year: "2016", type: "Education", color: "#2a7ab5" },
            { title: "Gen AI Master Course", org: "Growth School", year: "2024 – Ongoing", type: "Certification", color: "#e8623a" },
          ].map((item, i) => (
            <AnimatedSection key={i}>
              <div className="card-hover" style={{
                padding: "32px", border: `1px solid ${item.color}30`,
                borderRadius: 6, background: `linear-gradient(145deg, ${item.color}08, transparent)`,
                borderLeft: `3px solid ${item.color}`,
              }}>
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: 10, letterSpacing: "0.35em", color: item.color, marginBottom: 14 }}>{item.type}</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: "#e8e0d0", marginBottom: 8, fontWeight: 600 }}>{item.title}</h3>
                <p style={{ color: "#5a5040", fontSize: 14, marginBottom: 6 }}>{item.org}</p>
                <p style={{ fontFamily: "monospace", fontSize: 12, color: item.color, letterSpacing: "0.1em" }}>{item.year}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* WORK */}
      <section id="work" style={{ padding: "120px 40px", background: "rgba(255,255,255,0.015)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimatedSection>
            <p style={{ fontFamily: "'Cinzel', serif", fontSize: 11, letterSpacing: "0.4em", color: "#c9a84c", marginBottom: 20, textTransform: "uppercase", textAlign: "center" }}>Portfolio</p>
            <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 400, textAlign: "center", marginBottom: 80, color: "#e8e0d0" }}>
              Selected Work
            </h2>
          </AnimatedSection>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 32 }}>
            {PROJECTS.map((p, i) => (
              <AnimatedSection key={i}>
                <div className="card-hover" style={{
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 6, overflow: "hidden",
                  cursor: "pointer",
                  background: "rgba(255,255,255,0.02)",
                }}>
                  {/* Project visual */}
                  <div style={{
                    height: 200, background: `linear-gradient(135deg, ${p.color}22, ${p.color}08)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    position: "relative", borderBottom: `1px solid ${p.color}20`,
                  }}>
                    <div style={{ opacity: 0.3 }}><Mandala size={120} opacity={1} /></div>
                    <div style={{ position: "absolute", bottom: 16, right: 16 }}>
                      <span style={{ fontFamily: "'Cinzel', serif", fontSize: 10, letterSpacing: "0.25em", color: p.color, background: `${p.color}15`, border: `1px solid ${p.color}40`, borderRadius: 2, padding: "4px 10px" }}>
                        {p.category}
                      </span>
                    </div>
                  </div>
                  <div style={{ padding: "28px 32px" }}>
                    <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: "#e8e0d0", marginBottom: 10, fontWeight: 600 }}>{p.title}</h3>
                    <p style={{ color: "#6a6050", fontSize: 14, lineHeight: 1.8, marginBottom: 20 }}>{p.desc}</p>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {p.tags.map(t => (
                        <span key={t} style={{ fontSize: 11, color: "#5a5040", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 2, padding: "3px 10px", fontFamily: "'Cinzel', serif", letterSpacing: "0.1em" }}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "120px 40px", maxWidth: 1000, margin: "0 auto" }}>
        <AnimatedSection>
          <p style={{ fontFamily: "'Cinzel', serif", fontSize: 11, letterSpacing: "0.4em", color: "#c9a84c", marginBottom: 20, textTransform: "uppercase", textAlign: "center" }}>Connect</p>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 400, textAlign: "center", marginBottom: 16, color: "#e8e0d0" }}>
            Let's Create Together
          </h2>
          <p style={{ textAlign: "center", color: "#5a5040", fontSize: 16, lineHeight: 1.8, maxWidth: 520, margin: "0 auto 72px" }}>
            Have a project in mind? I'd love to explore how we can tell your story through the language of motion and design.
          </p>
        </AnimatedSection>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 72, alignItems: "start" }}>
          <AnimatedSection>
            <div>
              <div style={{ marginBottom: 48 }}>
                {[
                  { label: "Email", value: "shreemud@email.com", icon: "✉" },
                  { label: "Phone", value: "+91 98XXXXXXXX", icon: "✆" },
                  { label: "Location", value: "Mumbai, India", icon: "◉" },
                ].map((c) => (
                  <div key={c.label} style={{ marginBottom: 28 }}>
                    <div style={{ fontFamily: "'Cinzel', serif", fontSize: 10, letterSpacing: "0.35em", color: "#4a4030", marginBottom: 6 }}>{c.label}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ color: "#c9a84c", fontSize: 18 }}>{c.icon}</span>
                      <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, color: "#b8a880" }}>{c.value}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ height: 1, background: "rgba(201,168,76,0.15)", marginBottom: 32 }} />

              <div>
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: 10, letterSpacing: "0.35em", color: "#4a4030", marginBottom: 16 }}>FOLLOW</div>
                <div style={{ display: "flex", gap: 16 }}>
                  {["LinkedIn", "Behance", "Instagram"].map(s => (
                    <span key={s} style={{
                      fontFamily: "'Cinzel', serif", fontSize: 11, letterSpacing: "0.15em",
                      color: "#5a5040", border: "1px solid rgba(201,168,76,0.2)", borderRadius: 2,
                      padding: "8px 14px", cursor: "pointer", transition: "all 0.2s",
                    }}
                      onMouseEnter={e => { e.target.style.color = "#c9a84c"; e.target.style.borderColor = "rgba(201,168,76,0.6)"; }}
                      onMouseLeave={e => { e.target.style.color = "#5a5040"; e.target.style.borderColor = "rgba(201,168,76,0.2)"; }}
                    >{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <ContactForm />
          </AnimatedSection>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: "48px 40px", borderTop: "1px solid rgba(201,168,76,0.12)",
        textAlign: "center",
      }}>
        <div style={{ marginBottom: 20 }}><LotusIcon size={32} color="#c9a84c" /></div>
        <p style={{ fontFamily: "'Cinzel', serif", fontSize: 13, letterSpacing: "0.3em", color: "#2a2015" }}>
          SHREEMUD DAVE · CREATIVE DIRECTOR
        </p>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 13, color: "#2a2015", marginTop: 8, fontStyle: "italic" }}>
          Crafted with intention · Mumbai, India · {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
