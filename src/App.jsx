import React, { useEffect, useRef, useState } from "react";
import { SiHtml5, SiCss, SiJavascript, SiTailwindcss, SiReact, SiNodedotjs, SiSupabase, SiPython, SiGooglecolab, SiVercel, SiGit, SiGithub } from "react-icons/si";
import { FiMail, FiPhone, FiMessageCircle, FiSend, FiGithub, FiLinkedin, FiInstagram, FiSun, FiMoon, FiCode } from "react-icons/fi";
import { FaBrain, FaTrophy, FaRegLightbulb } from "react-icons/fa6";
import { LOGO, PHOTO, RESUME, EMAIL, PHONE, WHATSAPP, ROLES, ABOUT, EXPERIENCE, PROJECTS, SERVICES, SOCIALS } from "./data.js";

// name, icon, categories, brand colour class
const SKILLS = [
  ["HTML", SiHtml5, "Frontend", "html"], ["CSS", SiCss, "Frontend", "css"], ["JavaScript", SiJavascript, "Frontend", "js"], ["Tailwind CSS", SiTailwindcss, "Frontend", "tailwind"], ["React", SiReact, "Frontend", "react"],
  ["Node.js", SiNodedotjs, "Backend", "node"], ["Supabase", SiSupabase, "Backend", "supabase"],
  ["Python", SiPython, "AI", "py"], ["Google Colab", SiGooglecolab, "AI", "colab"],
  ["Vercel", SiVercel, "Deployment", "vercel"], ["Git", SiGit, "Deployment", "git"],
];
const NAV = ["Home", "About", "Experience", "Services", "Projects", "Skills", "Contact"];
const SOCIAL_ICONS = { GitHub: FiGithub, LinkedIn: FiLinkedin, WhatsApp: FiMessageCircle, Instagram: FiInstagram };
const go = (id) => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });

function Loader({ done }) {
  const words = ["Ideate", "Design", "Develop", "Innovate"];
  const [step, setStep] = useState(0);
  const [text, setText] = useState("");
  useEffect(() => {
    if (step === 0) { const t = setTimeout(() => setStep(1), 1800); return () => clearTimeout(t); }
    const w = words[step - 1];
    if (!w) { const t = setTimeout(done, 600); return () => clearTimeout(t); }
    const typing = text.length < w.length;
    const t = setTimeout(() => {
      if (typing) setText(w.slice(0, text.length + 1));
      else { setText(""); setStep(step + 1); }
    }, typing ? 80 : 450);
    return () => clearTimeout(t);
  }, [step, text]);
  return (
    <div className="loader">
      <div className="rings"><div className="tile"><span>P</span></div></div>
      {step === 0 ? <p className="loading">Loading Portfolio</p> : (
        <p className="words">{words.slice(0, step - 1).map((w) => <b key={w}>{w}.</b>)}{step <= 4 && <b className="caret">{text}</b>}</p>
      )}
    </div>
  );
}

// your picture in a circle; initials show until public/profile.jpeg exists
function Photo() {
  const [missing, setMissing] = useState(!PHOTO);
  return missing ? <span className="photo">HP</span> : <img className="photo" src={PHOTO} alt="Henry Pamela" onError={() => setMissing(true)} />;
}

function Typer() {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const full = ROLES[i];
    const wait = !del && n === full.length ? 1500 : del ? 40 : 85;
    const t = setTimeout(() => {
      if (!del && n === full.length) setDel(true);
      else if (del && n === 0) { setDel(false); setI((i + 1) % ROLES.length); }
      else setN(n + (del ? -1 : 1));
    }, wait);
    return () => clearTimeout(t);
  }, [i, n, del]);
  return <p className="typer"><span className="caret">{ROLES[i].slice(0, n)}</span></p>;
}

// Slowly drifting 3D star field
function Particles() {
  const ref = useRef(null);
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const c = ref.current, g = c.getContext("2d");
    const pts = Array.from({ length: innerWidth < 700 ? 220 : 500 }, () => [Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1]);
    let frame;
    const draw = (t) => {
      const a = still ? 0 : t * 0.000012, R = Math.max(c.width, c.height) * 0.75;
      g.clearRect(0, 0, c.width, c.height);
      g.fillStyle = getComputedStyle(c).color;
      for (const [x, y, z] of pts) {
        const x1 = x * Math.cos(a) - z * Math.sin(a), z1 = x * Math.sin(a) + z * Math.cos(a);
        const k = 1.6 / (2.4 + z1);
        g.globalAlpha = Math.min(0.6, k * 0.45);
        g.beginPath(); g.arc(c.width / 2 + x1 * k * R, c.height / 2 + y * k * R, k * 1.5, 0, 7); g.fill();
      }
      frame = requestAnimationFrame(draw);
    };
    const size = () => { c.width = innerWidth; c.height = innerHeight; };
    size(); frame = requestAnimationFrame(draw);
    addEventListener("resize", size);
    return () => { cancelAnimationFrame(frame); removeEventListener("resize", size); };
  }, []);
  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}

// Opens up every time it scrolls into view
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const o = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.classList.add("in");
      else if (e.boundingClientRect.top > 0) el.classList.remove("in");
    }, { threshold: 0.1 });
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return <div ref={ref} className={"reveal " + className} style={{ animationDelay: delay + "ms" }}>{children}</div>;
}

const Title = ({ title, sub }) => <h2>{title} - <span>{sub}!</span></h2>;
const Section = ({ id, title, sub, children }) => <section id={id}><Reveal><Title title={title} sub={sub} /></Reveal>{children}</section>;
const Tabs = ({ list, value, set }) => (
  <div className="tabs">{list.map((t) => <button key={t} aria-pressed={value === t} onClick={() => set(t)}>{t}</button>)}</div>
);

// The glowing marker travels down the middle line as you scroll
function Timeline() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const update = () => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--t", Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height)));
      el.querySelectorAll(".entry").forEach((n) => n.classList.toggle("on", n.getBoundingClientRect().top < innerHeight * 0.8));
    };
    update();
    addEventListener("scroll", update); addEventListener("resize", update);
    return () => { removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);
  return (
    <div className="timeline" ref={ref}>
      <div className="line"><i /><b /></div>
      {EXPERIENCE.map((x, i) => (
        <div key={x.company} className="entry">
          <span className="num">0{i + 1}</span>
          <time>{x.dates}</time>
          <div className="job">
            <span className="chip">{x.company}</span>
            <img className="joblogo" src={x.logo} alt={x.company + " logo"} />
            <h3>{x.role}</h3>
            <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState("dark");
  const [stuck, setStuck] = useState(false);
  const [active, setActive] = useState("Home");
  const [cat, setCat] = useState("All");
  const [skill, setSkill] = useState("All");
  const [note, setNote] = useState("");
  const nav = useRef(null);

  useEffect(() => { document.documentElement.setAttribute("data-theme", theme); }, [theme]);
  useEffect(() => {
    const scroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.setProperty("--p", max > 0 ? scrollY / max : 0);
      setStuck(scrollY > 80);
      const current = NAV.filter((n) => document.getElementById(n.toLowerCase())?.getBoundingClientRect().top < innerHeight * 0.4).pop();
      setActive(max > 0 && scrollY >= max - 4 ? "Contact" : current || "Home");
    };
    // cards bend toward the mouse
    let last;
    const tilt = (e) => {
      const card = e.target.closest?.(".about, .project, .service, .job");
      if (last && last !== card) last.style.transform = "";
      last = card;
      if (!card || e.pointerType !== "mouse") return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      const bend = card.classList.contains("about") ? 5 : 8;
      card.style.transform = `perspective(1000px) rotateX(${-y * bend}deg) rotateY(${x * bend}deg)`;
    };
    addEventListener("scroll", scroll); addEventListener("pointermove", tilt);
    return () => { removeEventListener("scroll", scroll); removeEventListener("pointermove", tilt); };
  }, []);
  // on small screens, keep the highlighted link visible
  useEffect(() => {
    const el = nav.current?.querySelector("[aria-current]");
    if (el) nav.current.scrollTo({ left: el.offsetLeft - nav.current.clientWidth / 2 + el.offsetWidth / 2, behavior: "smooth" });
  }, [active, stuck]);

  // opens WhatsApp with the message already written; the visitor presses send there
  function send(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const text = `Hello Pamela, my name is ${f.get("name")} (${f.get("email")}).\n\n${f.get("message")}`;
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    setNote("WhatsApp is opening. Press send there to deliver your message.");
  }
  const brand = <button className="brand" onClick={() => go("home")}><img src={LOGO} alt="" /><span>Pamela<i>.</i></span></button>;

  if (loading) return <Loader done={() => setLoading(false)} />;
  return (
    <div>
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <linearGradient id="pygrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0.48" stopColor="#3776ab" /><stop offset="0.52" stopColor="#ffd43b" /></linearGradient>
      </svg>
      <Particles />
      <div className="progress" />
      <nav ref={nav} className={"pill" + (stuck ? " show" : "")}>
        {NAV.map((n) => <button key={n} aria-current={active === n ? "true" : undefined} onClick={() => go(n)}>{n}</button>)}
      </nav>
      <button className="theme" aria-label={theme === "dark" ? "Light mode" : "Dark mode"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? <FiSun /> : <FiMoon />}</button>

      <main>
        <section id="home" className="hero">
          {[["code", FiCode], ["brain", FaBrain], ["trophy", FaTrophy], ["bulb", FaRegLightbulb]].map(([c, Icon], i) => <span key={c} className={"floater f" + i + " " + c} aria-hidden="true"><Icon /></span>)}
          <h1><span className="small">Hello, I'm</span><span className="big">Henry Pamela</span></h1>
          <Typer />
          <div className="row">
            <a className="btn" href={"mailto:" + EMAIL + "?subject=Hiring%20Inquiry"} onClick={() => go("contact")}>Hire Me</a>
            <a className="btn" href={RESUME} download="Henry_Pamela_Resume.pdf">Download Resume</a>
          </div>
        </section>

        <section id="about">
          <Reveal className="about">
            <Title title="About Me" sub="Behind the code" />
            <div className="aboutrow">
              <Photo />
              <div>{ABOUT.map((p) => <p key={p}>{p}</p>)}</div>
            </div>
          </Reveal>
        </section>

        <Section id="experience" title="Work Experience" sub="Professional journey"><Timeline /></Section>

        <Section id="services" title="Services" sub="What I offer">
          <div className="grid">{SERVICES.map(([t, d], i) => <Reveal key={t} delay={i * 220} className="box service"><h3>{t}</h3><p>{d}</p></Reveal>)}</div>
        </Section>

        <Section id="projects" title="Projects" sub="What I've built">
          <Tabs list={["All", "Web", "AI/ML"]} value={cat} set={setCat} />
          <div className="grid three">
            {PROJECTS.filter((p) => cat === "All" || p.cat === cat).map((p, i) => (
              <Reveal key={cat + p.title} delay={i * 80} className="box project">
                {p.image ? <img className="thumb" src={p.image} alt={p.title + " screenshot"} /> : <div className="thumb">{p.title[0]}</div>}
                <small>{p.tags}</small><h3>{p.title}</h3><p>{p.text}</p>
                {p.url && <a href={p.url} target="_blank" rel="noreferrer">View project</a>}
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Technical Skills" sub="Core expertise">
          <Tabs list={["All", "Frontend", "Backend", "AI", "Deployment"]} value={skill} set={setSkill} />
          <div className="skills">
            {SKILLS.filter((s) => skill === "All" || s[2].split(" ").includes(skill)).map(([name, Icon, , c], i) => (
              <Reveal key={skill + name} delay={i * 50} className="tool"><span className={"logo " + c}><Icon aria-hidden="true" /></span><span>{name}</span></Reveal>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Get In Touch" sub="Let's work together">
          <div className="contact">
            <Reveal className="stack">
              {[[FiLinkedin, "LinkedIn", "LinkedIn profile", SOCIALS[1][1]], [FiMail, "Email", EMAIL, "mailto:" + EMAIL], [FiPhone, "Phone", PHONE, "tel:+" + WHATSAPP], [FiMessageCircle, "WhatsApp", "Chat with me", "https://wa.me/" + WHATSAPP]].map(([Icon, label, value, href]) => (
                <a key={label} className="info" href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"><span className="ico"><Icon /></span><div><small>{label}</small><strong>{value}</strong></div></a>
              ))}
            </Reveal>
            <Reveal className="formbox">
              <form name="contact" onSubmit={send} className="stack">
                                <label>Full name<input id="name" name="name" required /></label>
                <label>Email<input id="email" name="email" type="email" required /></label>
                <label>Message<textarea id="message" name="message" rows="5" placeholder="Type your message here" required /></label>
                <button className="send">Send Message <FiSend /></button>
                {note && <p role="status">{note}</p>}
              </form>
            </Reveal>
          </div>
        </Section>
      </main>

      <footer>
        <div className="cols">
          <div>{brand}<p>Software and AI engineer building user-friendly, reliable, scalable web apps.</p></div>
          <div><h4>Navigate</h4><div className="col">{NAV.map((n) => <button key={n} onClick={() => go(n)}>{n}</button>)}</div></div>
          <div><h4>Connect</h4><div className="socials">{SOCIALS.map(([n, u]) => { const Icon = SOCIAL_ICONS[n]; return <a key={n} href={u} aria-label={n} target="_blank" rel="noreferrer"><Icon /></a>; })}</div></div>
        </div>
        <p className="copy">© 2026 Henry Pamela. All rights reserved.</p>
      </footer>
    </div>
  );
}
