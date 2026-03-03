import { useState, useEffect, useRef } from "react";

function ParticleCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    const DOTS = 90;
    const dots = Array.from({ length: DOTS }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.8 + 0.4,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
        if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0,229,255,0.65)"; ctx.fill();
        for (let j = i + 1; j < dots.length; j++) {
          const e = dots[j];
          const dx = d.x - e.x, dy = d.y - e.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(e.x, e.y);
            ctx.strokeStyle = `rgba(0,229,255,${0.14 * (1 - dist / 130)})`; ctx.lineWidth = 0.6; ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", opacity: 0.75 }} />;
}

function Blobs() {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden", pointerEvents: "none" }}>
      <div className="blob blob1" /><div className="blob blob2" /><div className="blob blob3" />
    </div>
  );
}

const NAV = ["Home", "Projects", "Experience", "Testimonials", "Contact"];

function Navbar({ active, setActive }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-logo"><span className="logo-bracket">&lt;</span><span className="logo-name">Alex.dev</span><span className="logo-bracket">/&gt;</span></div>
      <div className="nav-links">
        {NAV.map((n) => (
          <button key={n} className={`nav-btn ${active === n ? "nav-active" : ""}`}
            onClick={() => { setActive(n); document.getElementById(n.toLowerCase())?.scrollIntoView({ behavior: "smooth" }); }}>
            {n}
          </button>
        ))}
      </div>
    </nav>
  );
}

function Hero({ setActive }) {
  const [typed, setTyped] = useState("");
  const titles = ["Full-Stack Developer", "UI/UX Enthusiast", "Open Source Contributor"];
  const tIdx = useRef(0); const cIdx = useRef(0); const deleting = useRef(false);
  useEffect(() => {
    let timeout;
    const tick = () => {
      const current = titles[tIdx.current];
      if (!deleting.current) {
        cIdx.current++; setTyped(current.slice(0, cIdx.current));
        if (cIdx.current === current.length) { deleting.current = true; timeout = setTimeout(tick, 1800); return; }
      } else {
        cIdx.current--; setTyped(current.slice(0, cIdx.current));
        if (cIdx.current === 0) { deleting.current = false; tIdx.current = (tIdx.current + 1) % titles.length; }
      }
      timeout = setTimeout(tick, deleting.current ? 45 : 80);
    };
    timeout = setTimeout(tick, 600);
    return () => clearTimeout(timeout);
  }, []);
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-badge">👋 Available for hire</div>
        <h1 className="hero-title">Hi, I'm <span className="accent">Alex Morgan</span></h1>
        <div className="hero-typed"><span>{typed}</span><span className="cursor">|</span></div>
        <p className="hero-sub">I craft pixel-perfect digital experiences — from scalable back-end architecture to delightful, animated front-end interfaces.</p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => { setActive("Projects"); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}>View My Work</button>
          <button className="btn-ghost" onClick={() => { setActive("Contact"); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}>Get In Touch</button>
        </div>
        <div className="hero-stats">
          {[["5+","Years Exp"],["40+","Projects"],["20+","Clients"],["99%","Satisfaction"]].map(([n,l]) => (
            <div key={l} className="stat-card"><span className="stat-num">{n}</span><span className="stat-label">{l}</span></div>
          ))}
        </div>
      </div>
      <div className="hero-visual">
        <div className="avatar-ring">
          <div className="avatar-img">
            <svg viewBox="0 0 120 120" fill="none"><circle cx="60" cy="45" r="28" fill="#00e5ff" opacity="0.9"/><ellipse cx="60" cy="110" rx="42" ry="28" fill="#0057ff" opacity="0.7"/><circle cx="60" cy="60" r="58" fill="none" stroke="#00e5ff" strokeWidth="1" strokeDasharray="4 6" opacity="0.4"/></svg>
          </div>
          <div className="orbit orbit1"><div className="orb-dot" /></div>
          <div className="orbit orbit2"><div className="orb-dot orb-dot2" /></div>
          <div className="orbit orbit3"><div className="orb-dot orb-dot3" /></div>
          <div className="tech-badge tb1">React</div><div className="tech-badge tb2">Node</div>
          <div className="tech-badge tb3">TypeScript</div><div className="tech-badge tb4">AWS</div>
        </div>
      </div>
    </section>
  );
}

// Each card gets its own float profile: amplitude, duration, delay, rotation
const FLOAT_PROFILES = [
  { amp: 14, dur: 3.8, delay: 0,    rot: 1.2  },
  { amp: 10, dur: 4.5, delay: 0.6,  rot: -0.8 },
  { amp: 16, dur: 3.2, delay: 1.1,  rot: 1.5  },
  { amp: 11, dur: 4.9, delay: 0.3,  rot: -1.0 },
  { amp: 13, dur: 3.6, delay: 0.9,  rot: 0.9  },
  { amp: 9,  dur: 4.2, delay: 1.5,  rot: -1.3 },
];

const PROJECTS = [
  { tag:"Full-Stack", title:"NexaCommerce", desc:"High-performance e-commerce platform with real-time inventory, Stripe integration, and AI-powered product recommendations.", tech:["Next.js","PostgreSQL","Redis","Stripe"], color:"#00e5ff", icon:"🛒" },
  { tag:"Mobile", title:"PulseHealth", desc:"React Native health-tracking app with wearable sync, ML-driven insights, and telemedicine video consultations.", tech:["React Native","TensorFlow","Firebase","WebRTC"], color:"#38bdf8", icon:"❤️" },
  { tag:"SaaS", title:"FlowBoard", desc:"Collaborative project management tool with live cursors, Kanban boards, Gantt charts, and Slack-style notifications.", tech:["Vue 3","Supabase","Socket.io","D3"], color:"#0ea5e9", icon:"📋" },
  { tag:"AI / ML", title:"VisionDocs", desc:"Document intelligence platform — upload PDFs, ask questions in natural language, auto-generate summaries and action items.", tech:["Python","LangChain","OpenAI","FastAPI"], color:"#7dd3fc", icon:"🧠" },
  { tag:"DevOps", title:"CloudPilot", desc:"Infrastructure-as-code dashboard for AWS, visualising spend, drift detection, and one-click rollback for IaC deployments.", tech:["Go","Terraform","AWS CDK","React"], color:"#00b4d8", icon:"☁️" },
  { tag:"Open Source", title:"AnimateKit", desc:"Lightweight (3 KB) CSS-in-JS animation library with 80+ spring presets, timeline control, and zero-dependency API.", tech:["TypeScript","Rollup","Jest","Storybook"], color:"#48cae4", icon:"✨" },
];

function ProjectCard({ p, i }) {
  const [hov, setHov] = useState(false);
  const fp = FLOAT_PROFILES[i % FLOAT_PROFILES.length];
  const floatName = `cardFloat${i}`;

  // Inline keyframe injected per card via a style tag
  const keyframe = `
    @keyframes ${floatName} {
      0%   { transform: translateY(0px) rotate(0deg); }
      25%  { transform: translateY(-${fp.amp * 0.6}px) rotate(${fp.rot * 0.4}deg); }
      50%  { transform: translateY(-${fp.amp}px) rotate(${fp.rot}deg); }
      75%  { transform: translateY(-${fp.amp * 0.4}px) rotate(${fp.rot * 0.2}deg); }
      100% { transform: translateY(0px) rotate(0deg); }
    }
  `;

  return (
    <>
      <style>{keyframe}</style>
      <div
        className={`project-card${hov ? " card-hovered" : ""}`}
        style={{
          "--card-color": p.color,
          animationDelay: `${i * 0.08}s`,
          animation: hov
            ? `${floatName} ${fp.dur}s ease-in-out infinite`
            : `fadeInUp 0.6s ${i * 0.08}s ease both, ${floatName} ${fp.dur}s ${fp.delay}s ease-in-out infinite`,
        }}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
      >
        {/* shimmer sweep on hover */}
        <div className="card-shimmer" />

        <div className="card-top">
          <span className="card-icon">{p.icon}</span>
          <span className="card-tag" style={{ color: p.color }}>{p.tag}</span>
        </div>
        <h3 className="card-title">{p.title}</h3>
        <p className="card-desc">{p.desc}</p>
        <div className="card-tech">{p.tech.map(t => <span key={t} className="tech-pill">{t}</span>)}</div>
        <div className="card-footer"><a className="card-link" href="#" style={{ color: p.color }}>View Project →</a></div>
        <div className="card-glow" style={{ background: `radial-gradient(circle at 50% 0%,${p.color}30 0%,transparent 70%)` }} />
      </div>
    </>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-header">
        <span className="section-tag">My Work</span>
        <h2 className="section-title">Featured <span className="accent">Projects</span></h2>
        <p className="section-sub">A curated selection of things I've built — from side projects to enterprise systems.</p>
      </div>
      <div className="projects-grid">
        {PROJECTS.map((p, i) => <ProjectCard key={p.title} p={p} i={i} />)}
      </div>
    </section>
  );
}

const EXPERIENCE = [
  { role:"Senior Full-Stack Engineer", company:"Vercel", period:"2022 – Present", desc:"Led a 6-person team shipping the Edge Middleware runtime. Reduced cold-start latency by 62%. Introduced automated canary deployments saving ~8 hrs/week of manual QA.", skills:["Next.js","Rust","Kubernetes","Observability"], color:"#00e5ff" },
  { role:"Software Engineer II", company:"Shopify", period:"2020 – 2022", desc:"Owned the checkout performance workstream across 1M+ storefronts. Rewrote the payment-method selector in React, cutting cart abandonment by 11%.", skills:["Ruby on Rails","React","GraphQL","MySQL"], color:"#38bdf8" },
  { role:"Frontend Engineer", company:"Figma", period:"2018 – 2020", desc:"Built the prototype interaction panel from scratch. Shipped real-time cursor presence for teams of up to 50 simultaneous collaborators using CRDTs.", skills:["TypeScript","WebGL","WebSockets","Rust/WASM"], color:"#0ea5e9" },
  { role:"Junior Developer", company:"Freelance", period:"2016 – 2018", desc:"Delivered 18 client websites across fintech, healthcare, and media. Established a component library reused across 12 projects, cutting delivery time by 40%.", skills:["Vue.js","Laravel","SASS","MySQL"], color:"#7dd3fc" },
];

function Experience() {
  const [active, setActive] = useState(0);
  const exp = EXPERIENCE[active];
  return (
    <section id="experience" className="section section-alt">
      <div className="section-header">
        <span className="section-tag">Career</span>
        <h2 className="section-title">Work <span className="accent">Experience</span></h2>
        <p className="section-sub">Five years building products used by millions of people worldwide.</p>
      </div>
      <div className="exp-layout">
        <div className="exp-tabs">
          {EXPERIENCE.map((e,i)=>(
            <button key={e.company} className={`exp-tab${active===i?" exp-tab-active":""}`} style={{"--tab-color":e.color}} onClick={()=>setActive(i)}>
              <span className="exp-tab-company">{e.company}</span><span className="exp-tab-period">{e.period}</span>
            </button>
          ))}
        </div>
        <div className="exp-detail" key={active}>
          <div className="exp-role-line"><h3 className="exp-role">{exp.role}</h3><span className="exp-company-badge" style={{color:exp.color}}>@ {exp.company}</span></div>
          <span className="exp-period-tag">{exp.period}</span>
          <p className="exp-desc">{exp.desc}</p>
          <div className="exp-skills">{exp.skills.map(s=><span key={s} className="exp-skill" style={{borderColor:exp.color+"55",color:exp.color}}>{s}</span>)}</div>
        </div>
      </div>
    </section>
  );
}

const TESTIMONIALS = [
  { name:"Sarah Chen", role:"VP Engineering @ Vercel", avatar:"SC", text:"Alex is the kind of engineer who makes the whole team better. Their ability to translate complex system requirements into elegant, maintainable code is genuinely rare.", rating:5, color:"#00e5ff" },
  { name:"Marcus Reid", role:"CTO @ Shopify Payments", avatar:"MR", text:"Working with Alex on the checkout rewrite was a highlight of my year. They brought both technical depth and real empathy for the end-user — an uncommon combination.", rating:5, color:"#38bdf8" },
  { name:"Priya Nair", role:"Product Lead @ Figma", avatar:"PN", text:"Alex shipped features our customers absolutely loved, faster than anyone expected. The CRDT multiplayer presence work is still one of our most admired features.", rating:5, color:"#0ea5e9" },
  { name:"Liam Torres", role:"Founder @ NexaStartup", avatar:"LT", text:"I hired Alex for a 3-month freelance contract and they delivered an entire platform in 6 weeks. Quality, communication, creativity — 10/10 across the board.", rating:5, color:"#7dd3fc" },
];

function TestimonialCard({ t, i }) {
  const [hov, setHov] = useState(false);
  return (
    <div className={`testi-card${hov?" card-hovered":""}`} style={{"--card-color":t.color,animationDelay:`${i*0.1}s`}} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}>
      <div className="testi-quote">"</div>
      <p className="testi-text">{t.text}</p>
      <div className="testi-stars">{"★".repeat(t.rating)}</div>
      <div className="testi-author">
        <div className="testi-avatar" style={{background:t.color+"28",color:t.color}}>{t.avatar}</div>
        <div><div className="testi-name">{t.name}</div><div className="testi-role">{t.role}</div></div>
      </div>
      <div className="card-glow" style={{background:`radial-gradient(circle at 50% 100%,${t.color}1e 0%,transparent 70%)`}} />
    </div>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="section-header">
        <span className="section-tag">Kind Words</span>
        <h2 className="section-title">What People <span className="accent">Say</span></h2>
        <p className="section-sub">Feedback from colleagues, managers, and clients I've had the pleasure to work with.</p>
      </div>
      <div className="testi-grid">{TESTIMONIALS.map((t,i)=><TestimonialCard key={t.name} t={t} i={i}/>)}</div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name:"", email:"", message:"" });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState("");
  const handle = (e) => setForm({...form,[e.target.name]:e.target.value});
  const submit = (e) => { e.preventDefault(); if(form.name&&form.email&&form.message) setSent(true); };
  return (
    <section id="contact" className="section section-alt">
      <div className="section-header">
        <span className="section-tag">Say Hello</span>
        <h2 className="section-title">Get In <span className="accent">Touch</span></h2>
        <p className="section-sub">Have a project in mind or just want to chat? My inbox is always open.</p>
      </div>
      <div className="contact-layout">
        <div className="contact-info">
          {[{icon:"📧",label:"Email",val:"alex@morgan.dev"},{icon:"📍",label:"Location",val:"San Francisco, CA"},{icon:"💼",label:"LinkedIn",val:"/in/alexmorgan"},{icon:"🐙",label:"GitHub",val:"github.com/alexmorgan"}].map(c=>(
            <div key={c.label} className="contact-item"><span className="contact-icon">{c.icon}</span><div><div className="contact-label">{c.label}</div><div className="contact-val">{c.val}</div></div></div>
          ))}
          <div className="contact-avail"><span className="avail-dot"/>Available for new projects</div>
        </div>
        <div className="contact-form-wrap">
          {sent ? (
            <div className="form-success">
              <div className="success-icon">✅</div>
              <h3>Message Sent!</h3>
              <p>Thanks for reaching out. I'll get back to you within 24 hours.</p>
              <button className="btn-primary" onClick={()=>{setSent(false);setForm({name:"",email:"",message:""});}}>Send Another</button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={submit}>
              {[{name:"name",label:"Your Name",type:"text",placeholder:"Alex Johnson"},{name:"email",label:"Email Address",type:"email",placeholder:"alex@example.com"}].map(f=>(
                <div key={f.name} className={`form-group${focused===f.name?" form-focused":""}`}>
                  <label className="form-label">{f.label}</label>
                  <input className="form-input" type={f.type} name={f.name} placeholder={f.placeholder} value={form[f.name]} onChange={handle} onFocus={()=>setFocused(f.name)} onBlur={()=>setFocused("")} required/>
                </div>
              ))}
              <div className={`form-group${focused==="message"?" form-focused":""}`}>
                <label className="form-label">Your Message</label>
                <textarea className="form-input form-textarea" name="message" placeholder="Tell me about your project..." value={form.message} onChange={handle} onFocus={()=>setFocused("message")} onBlur={()=>setFocused("")} required rows={5}/>
              </div>
              <button type="submit" className="btn-primary btn-full">Send Message →</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-logo"><span className="logo-bracket">&lt;</span>Alex.dev<span className="logo-bracket">/&gt;</span></span>
        <span className="footer-copy">© 2025 Alex Morgan · Built with React & ❤️</span>
        <div className="footer-links">{["GitHub","LinkedIn","Twitter","Dribbble"].map(l=><a key={l} href="#" className="footer-link">{l}</a>)}</div>
      </div>
    </footer>
  );
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  :root{
    --bg:#020c18;--bg2:#031525;--surface:#071e36;--surface2:#082848;
    --border:rgba(0,229,255,0.13);--accent:#00e5ff;--accent2:#38bdf8;
    --text:#dff4ff;--muted:#6a92b0;
    --font-head:'Syne',sans-serif;--font-body:'DM Sans',sans-serif
  }
  html{scroll-behavior:smooth}
  body{background:var(--bg);color:var(--text);font-family:var(--font-body);line-height:1.7;overflow-x:hidden}

  /* blobs */
  .blob{position:absolute;border-radius:50%;filter:blur(90px);opacity:0.13;animation:blobFloat 14s ease-in-out infinite}
  .blob1{width:640px;height:640px;background:#00e5ff;top:-160px;left:-220px;animation-delay:0s}
  .blob2{width:520px;height:520px;background:#0057ff;top:42%;right:-160px;animation-delay:-5s}
  .blob3{width:440px;height:440px;background:#00b4d8;bottom:-110px;left:32%;animation-delay:-9s}
  @keyframes blobFloat{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(28px,-18px) scale(1.05)}66%{transform:translate(-18px,28px) scale(0.96)}}

  /* navbar */
  .navbar{position:fixed;top:0;left:0;right:0;z-index:100;display:flex;align-items:center;justify-content:space-between;padding:20px 60px;transition:all 0.3s ease}
  .navbar.scrolled{background:rgba(2,12,24,0.88);backdrop-filter:blur(20px);border-bottom:1px solid var(--border);padding:14px 60px}
  .nav-logo{font-family:var(--font-head);font-size:1.2rem;font-weight:700}
  .logo-bracket{color:var(--accent)}.logo-name{color:var(--text);margin:0 2px}
  .nav-links{display:flex;gap:4px}
  .nav-btn{background:none;border:none;cursor:pointer;font-family:var(--font-body);font-size:0.9rem;color:var(--muted);padding:8px 18px;border-radius:100px;transition:all 0.25s ease}
  .nav-btn:hover{color:var(--text);background:var(--surface)}
  .nav-active{color:var(--accent)!important;background:rgba(0,229,255,0.09)!important}

  /* hero */
  .hero{position:relative;z-index:1;min-height:100vh;display:flex;align-items:center;padding:120px 60px 80px;gap:60px}
  .hero-content{flex:1;max-width:620px}
  .hero-badge{display:inline-flex;align-items:center;gap:8px;background:rgba(0,229,255,0.09);border:1px solid rgba(0,229,255,0.22);color:var(--accent);font-size:0.82rem;font-weight:500;padding:6px 16px;border-radius:100px;margin-bottom:28px;animation:fadeInUp 0.6s ease both}
  .hero-title{font-family:var(--font-head);font-size:clamp(2.6rem,5vw,4rem);font-weight:800;line-height:1.1;margin-bottom:16px;animation:fadeInUp 0.7s 0.1s ease both}
  .accent{color:var(--accent)}
  .hero-typed{font-family:var(--font-head);font-size:clamp(1.2rem,2.5vw,1.7rem);color:var(--accent2);font-weight:600;margin-bottom:24px;min-height:2.5rem;animation:fadeInUp 0.7s 0.2s ease both}
  .cursor{animation:blink 1s step-end infinite}
  @keyframes blink{50%{opacity:0}}
  .hero-sub{color:var(--muted);font-size:1.05rem;max-width:520px;margin-bottom:40px;animation:fadeInUp 0.7s 0.3s ease both}
  .hero-actions{display:flex;gap:16px;margin-bottom:56px;animation:fadeInUp 0.7s 0.4s ease both}
  .hero-stats{display:flex;gap:24px;animation:fadeInUp 0.7s 0.5s ease both}
  .stat-card{display:flex;flex-direction:column;background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:16px 22px;transition:transform 0.25s,border-color 0.25s}
  .stat-card:hover{transform:translateY(-4px);border-color:rgba(0,229,255,0.4)}
  .stat-num{font-family:var(--font-head);font-size:1.6rem;font-weight:800;color:var(--accent)}
  .stat-label{font-size:0.75rem;color:var(--muted)}
  .hero-visual{flex:0 0 380px;display:flex;justify-content:center;align-items:center;animation:fadeInUp 0.8s 0.3s ease both}
  .avatar-ring{position:relative;width:320px;height:320px;display:flex;align-items:center;justify-content:center}
  .avatar-img{width:200px;height:200px;border-radius:50%;background:var(--surface2);border:2px solid rgba(0,229,255,0.3);display:flex;align-items:center;justify-content:center;overflow:hidden;z-index:2;box-shadow:0 0 50px rgba(0,229,255,0.18)}
  .avatar-img svg{width:140px;height:140px}
  .orbit{position:absolute;border-radius:50%;border:1px dashed rgba(0,229,255,0.2);animation:spin linear infinite}
  .orbit1{width:260px;height:260px;animation-duration:18s}
  .orbit2{width:310px;height:310px;animation-duration:28s;animation-direction:reverse}
  .orbit3{width:360px;height:360px;animation-duration:22s}
  @keyframes spin{to{transform:rotate(360deg)}}
  .orb-dot{position:absolute;top:-4px;left:50%;width:8px;height:8px;border-radius:50%;background:var(--accent);box-shadow:0 0 12px var(--accent)}
  .orb-dot2{background:#38bdf8;box-shadow:0 0 12px #38bdf8}
  .orb-dot3{background:#0057ff;box-shadow:0 0 12px #0057ff}
  .tech-badge{position:absolute;background:var(--surface2);border:1px solid var(--border);color:var(--text);font-size:0.72rem;font-weight:600;padding:5px 12px;border-radius:100px;font-family:var(--font-head);z-index:3;animation:techFloat 4s ease-in-out infinite}
  .tb1{top:5%;left:10%;animation-delay:0s}.tb2{top:5%;right:5%;animation-delay:1s}
  .tb3{bottom:10%;left:5%;animation-delay:2s}.tb4{bottom:10%;right:10%;animation-delay:1.5s}
  @keyframes techFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}

  /* buttons */
  .btn-primary{background:linear-gradient(135deg,#00e5ff 0%,#0057ff 100%);color:#020c18;font-family:var(--font-head);font-weight:700;font-size:0.92rem;padding:14px 30px;border-radius:100px;border:none;cursor:pointer;transition:all 0.25s ease;box-shadow:0 0 28px rgba(0,229,255,0.3)}
  .btn-primary:hover{transform:translateY(-2px);box-shadow:0 0 44px rgba(0,229,255,0.55);filter:brightness(1.1)}
  .btn-ghost{background:transparent;color:var(--text);font-family:var(--font-head);font-weight:600;font-size:0.92rem;padding:14px 30px;border-radius:100px;border:1px solid var(--border);cursor:pointer;transition:all 0.25s ease}
  .btn-ghost:hover{border-color:var(--accent);color:var(--accent);box-shadow:0 0 18px rgba(0,229,255,0.13)}
  .btn-full{width:100%}

  /* section */
  .section{position:relative;z-index:1;padding:100px 60px}
  .section-alt{background:var(--bg2)}
  .section-header{text-align:center;margin-bottom:70px}
  .section-tag{display:inline-block;background:rgba(0,229,255,0.08);border:1px solid rgba(0,229,255,0.22);color:var(--accent);font-size:0.78rem;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;padding:5px 16px;border-radius:100px;margin-bottom:16px}
  .section-title{font-family:var(--font-head);font-size:clamp(2rem,3.5vw,2.8rem);font-weight:800;margin-bottom:16px}
  .section-sub{color:var(--muted);font-size:1rem;max-width:520px;margin:0 auto}

  /* ── PROJECT CARDS with float ── */
  .projects-grid{
    display:grid;
    grid-template-columns:repeat(auto-fill,minmax(320px,1fr));
    gap:32px;
    /* extra vertical space so floating cards don't clip */
    padding: 16px 4px 40px;
  }

  .project-card{
    position:relative;
    overflow:hidden;
    background:var(--surface);
    border:1px solid var(--border);
    border-radius:20px;
    padding:28px;
    cursor:pointer;
    /* shadow cast below card, grows on hover */
    box-shadow:
      0 8px 24px rgba(0,0,0,0.35),
      0 0 0 0px rgba(0,229,255,0);
    transition:
      border-color 0.35s ease,
      box-shadow 0.35s ease;
    will-change: transform;
  }

  /* hover amplifies the float AND adds glow border + deeper shadow */
  .project-card.card-hovered{
    border-color: color-mix(in srgb, var(--card-color) 50%, transparent) !important;
    box-shadow:
      0 28px 56px rgba(0,0,0,0.55),
      0 0 0 1px color-mix(in srgb, var(--card-color) 28%, transparent),
      0 0 32px color-mix(in srgb, var(--card-color) 15%, transparent) !important;
  }

  /* shimmer streak that sweeps left→right on hover */
  .card-shimmer{
    position:absolute;
    top:0; left:-100%; width:60%; height:100%;
    background:linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.06) 50%, transparent 60%);
    pointer-events:none;
    transition:left 0s;
  }
  .project-card.card-hovered .card-shimmer{
    left:160%;
    transition: left 0.55s ease;
  }

  .card-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px}
  .card-icon{font-size:1.8rem;filter:drop-shadow(0 0 6px var(--card-color))}
  .card-tag{font-size:0.78rem;font-weight:600;text-transform:uppercase;letter-spacing:0.08em}
  .card-title{font-family:var(--font-head);font-size:1.25rem;font-weight:700;margin-bottom:12px}
  .card-desc{color:var(--muted);font-size:0.9rem;line-height:1.65;margin-bottom:20px}
  .card-tech{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px}
  .tech-pill{background:rgba(0,229,255,0.05);border:1px solid var(--border);color:var(--muted);font-size:0.75rem;padding:3px 12px;border-radius:100px;transition:border-color 0.2s,color 0.2s}
  .project-card.card-hovered .tech-pill{border-color:color-mix(in srgb,var(--card-color) 30%,transparent);color:var(--text)}
  .card-footer{border-top:1px solid var(--border);padding-top:16px}
  .card-link{font-size:0.88rem;font-weight:600;text-decoration:none;transition:opacity 0.2s}
  .card-link:hover{opacity:0.75}
  .card-glow{position:absolute;inset:0;pointer-events:none;transition:opacity 0.4s;opacity:0}
  .project-card.card-hovered .card-glow{opacity:1}

  /* experience */
  .exp-layout{display:flex;gap:40px;max-width:900px;margin:0 auto}
  .exp-tabs{display:flex;flex-direction:column;gap:8px;width:220px;flex-shrink:0}
  .exp-tab{background:none;border:none;cursor:pointer;display:flex;flex-direction:column;align-items:flex-start;padding:14px 18px;border-radius:12px;border-left:3px solid transparent;transition:all 0.25s ease}
  .exp-tab:hover{background:var(--surface)}
  .exp-tab-active{background:var(--surface)!important;border-left-color:var(--tab-color)!important}
  .exp-tab-company{font-family:var(--font-head);font-weight:700;font-size:0.95rem;color:var(--text)}
  .exp-tab-period{font-size:0.75rem;color:var(--muted);margin-top:3px}
  .exp-detail{flex:1;background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:32px;animation:fadeInUp 0.35s ease}
  .exp-role-line{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:8px}
  .exp-role{font-family:var(--font-head);font-size:1.35rem;font-weight:800}
  .exp-company-badge{font-family:var(--font-head);font-size:1rem;font-weight:600}
  .exp-period-tag{display:inline-block;font-size:0.78rem;color:var(--muted);background:rgba(0,229,255,0.05);padding:3px 12px;border-radius:100px;margin-bottom:20px}
  .exp-desc{color:var(--muted);font-size:0.95rem;line-height:1.75;margin-bottom:24px}
  .exp-skills{display:flex;flex-wrap:wrap;gap:10px}
  .exp-skill{font-size:0.8rem;padding:5px 14px;border-radius:100px;border:1px solid;background:rgba(0,229,255,0.04)}

  /* testimonials */
  .testi-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:24px}
  .testi-card{position:relative;overflow:hidden;background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:32px;transition:transform 0.3s ease,border-color 0.3s ease,box-shadow 0.3s ease;animation:fadeInUp 0.6s ease both;cursor:default}
  .testi-card:hover{transform:translateY(-8px);border-color:color-mix(in srgb,var(--card-color) 38%,transparent);box-shadow:0 20px 48px rgba(0,0,0,0.45)}
  .testi-quote{font-size:5rem;line-height:1;color:var(--accent);opacity:0.12;font-family:Georgia,serif;margin-bottom:-20px}
  .testi-text{color:var(--muted);font-size:0.93rem;line-height:1.75;margin-bottom:20px}
  .testi-stars{color:#38bdf8;font-size:1rem;margin-bottom:20px;letter-spacing:2px}
  .testi-author{display:flex;align-items:center;gap:14px}
  .testi-avatar{width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:var(--font-head);font-weight:700;font-size:0.82rem}
  .testi-name{font-family:var(--font-head);font-weight:700;font-size:0.95rem}
  .testi-role{font-size:0.78rem;color:var(--muted)}

  /* contact */
  .contact-layout{display:flex;gap:60px;max-width:1000px;margin:0 auto;align-items:flex-start}
  .contact-info{flex:0 0 280px;display:flex;flex-direction:column;gap:24px}
  .contact-item{display:flex;align-items:flex-start;gap:16px}
  .contact-icon{font-size:1.4rem;margin-top:2px}
  .contact-label{font-size:0.75rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--muted)}
  .contact-val{font-family:var(--font-head);font-weight:600;font-size:0.92rem}
  .contact-avail{display:flex;align-items:center;gap:10px;background:rgba(0,229,255,0.08);border:1px solid rgba(0,229,255,0.22);color:var(--accent);font-size:0.83rem;font-weight:500;padding:10px 18px;border-radius:100px;width:fit-content}
  .avail-dot{width:8px;height:8px;border-radius:50%;background:var(--accent);animation:pulse 2s ease-in-out infinite}
  @keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(0,229,255,0.55)}50%{box-shadow:0 0 0 7px rgba(0,229,255,0)}}
  .contact-form-wrap{flex:1}
  .contact-form{display:flex;flex-direction:column;gap:20px}
  .form-group{display:flex;flex-direction:column;gap:8px}
  .form-label{font-size:0.82rem;font-weight:600;color:var(--muted)}
  .form-input{background:var(--surface);border:1px solid var(--border);color:var(--text);font-family:var(--font-body);font-size:0.95rem;padding:14px 18px;border-radius:12px;outline:none;transition:border-color 0.25s,box-shadow 0.25s;resize:vertical}
  .form-input:focus{border-color:var(--accent);box-shadow:0 0 0 3px rgba(0,229,255,0.14)}
  .form-input::placeholder{color:rgba(106,146,176,0.5)}
  .form-focused .form-label{color:var(--accent)}
  .form-success{background:var(--surface);border:1px solid rgba(0,229,255,0.22);border-radius:20px;padding:48px;text-align:center}
  .success-icon{font-size:3rem;margin-bottom:16px}
  .form-success h3{font-family:var(--font-head);font-size:1.4rem;font-weight:700;margin-bottom:12px}
  .form-success p{color:var(--muted);margin-bottom:28px}

  /* footer */
  .footer{position:relative;z-index:1;border-top:1px solid var(--border);padding:32px 60px}
  .footer-inner{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px}
  .footer-logo{font-family:var(--font-head);font-weight:700;font-size:1rem}
  .footer-copy{color:var(--muted);font-size:0.83rem}
  .footer-links{display:flex;gap:24px}
  .footer-link{color:var(--muted);text-decoration:none;font-size:0.85rem;transition:color 0.2s}
  .footer-link:hover{color:var(--accent)}

  /* base animations */
  @keyframes fadeInUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}

  /* responsive */
  @media(max-width:900px){
    .navbar{padding:16px 24px}.navbar.scrolled{padding:12px 24px}
    .hero{flex-direction:column;padding:100px 24px 60px;text-align:center}
    .hero-actions{justify-content:center}.hero-stats{justify-content:center;flex-wrap:wrap}
    .hero-visual{display:none}.section{padding:80px 24px}
    .exp-layout{flex-direction:column}.exp-tabs{flex-direction:row;overflow-x:auto;width:100%}
    .exp-tab{min-width:140px}.contact-layout{flex-direction:column}
    .contact-info{flex:unset;width:100%}.footer{padding:28px 24px}
    .footer-inner{flex-direction:column;text-align:center}
    .nav-links{gap:0}.nav-btn{padding:8px 10px;font-size:0.82rem}
  }
  @media(prefers-reduced-motion:reduce){
    .project-card{animation:none!important}
  }
`;

export default function Portfolio() {
  const [active, setActive] = useState("Home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if(e.isIntersecting){ const m=NAV.find(n=>n.toLowerCase()===e.target.id); if(m) setActive(m); } }),
      { threshold: 0.35 }
    );
    NAV.forEach(n => { const el=document.getElementById(n.toLowerCase()); if(el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <style>{styles}</style>
      <ParticleCanvas />
      <Blobs />
      <Navbar active={active} setActive={setActive} />
      <main>
        <Hero setActive={setActive} />
        <Projects />
        <Experience />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
