import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight, BrainCircuit, Code2, Cpu, ShieldCheck, FlaskConical,
  Menu, X, CheckCircle2, Mail, MapPin, Linkedin, Instagram, Github,
  MoonStar, SunMedium
} from "lucide-react";

const nav = [
  ["Home", "home"], ["About", "about"], ["Services", "services"],
  ["Team", "team"], ["Contact", "contact"]
];

const services = [
  { icon: Code2, title: "Custom Software", text: "Bespoke software solutions for aerospace and other industries." },
  { icon: BrainCircuit, title: "Data Analysis", text: "Advanced data analysis for satellite imagery and space research." },
  { icon: ShieldCheck, title: "Mission Support", text: "Software and systems for mission control and operations." },
  { icon: ShieldCheck, title: "Cybersecurity", text: "Application security, vulnerability assessment, security monitoring and digital protection." }
];

const team = [
  { name: "Founder & CEO", role: "Strategy & Leadership", description: "With a deep understanding of advanced engineering and innovation, our founder leads the company vision, partnerships, and product strategy for future-ready technology solutions.", quote: "\"We build the future through disciplined innovation and thoughtful execution.\"", photo: "/buvanaeshwaran.jpg" },
  { name: "Technical Lead", role: "Product & Engineering", description: "Our technical lead drives product development, satellite intelligence workflows, and research-backed software systems that turn complex ideas into scalable solutions.", quote: "\"The best engineering teams solve problems with clarity, focus, and elegant systems.\"", photo: "/praveenkumar.jpg" }
];

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: .65, delay, ease: "easeOut" }}
      className={className}
    >{children}</motion.div>
  );
}

function Navbar({ theme, setTheme }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pt-4">
      <nav className="glass mx-auto max-w-6xl rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3 font-extrabold tracking-tight text-[var(--text)]">
          <span className="grid place-items-center w-9 h-9 rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">H</span>
          <span>HACKER <span className="text-blue-600">INDIA</span></span>
        </a>
        <div className="hidden md:flex items-center gap-7 text-sm font-semibold text-[var(--text-soft)]">
          {nav.map(([label,id]) => <a key={id} href={"#"+id} className="hover:text-blue-600 transition">{label}</a>)}
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full border border-[var(--border)] bg-[var(--surface-strong)] p-2.5 text-[var(--text)] shadow-sm transition hover:border-blue-300 hover:text-blue-600"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <SunMedium size={18} /> : <MoonStar size={18} />}
          </button>
          <a href="#contact" className="rounded-xl bg-blue-600 text-white px-4 py-2.5 hover:bg-blue-700 transition">Let's Talk</a>
        </div>
        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full border border-[var(--border)] bg-[var(--surface-strong)] p-2.5 text-[var(--text)] shadow-sm"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <SunMedium size={18} /> : <MoonStar size={18} />}
          </button>
          <button className="p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="glass mx-auto mt-2 max-w-6xl rounded-2xl p-4 md:hidden">
          {nav.map(([label,id]) => <a key={id} onClick={() => setOpen(false)} href={"#"+id} className="block px-3 py-3 font-semibold text-[var(--text)]">{label}</a>)}
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden flex items-center grid-bg bg-[var(--bg)]">
      <div className="absolute -top-40 -right-40 w-[34rem] h-[34rem] rounded-full bg-blue-300/20 blur-3xl" />
      <div className="absolute bottom-0 -left-40 w-[30rem] h-[30rem] rounded-full bg-sky-200/25 blur-3xl" />
      <div className="absolute inset-0 pointer-events-none opacity-50">
        <div className="absolute top-[30%] left-[8%] w-2 h-2 rounded-full bg-blue-500" />
        <div className="absolute top-[24%] left-[55%] w-2 h-2 rounded-full bg-sky-400" />
        <div className="absolute top-[65%] right-[12%] w-2 h-2 rounded-full bg-blue-400" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8 pt-32 pb-20 grid lg:grid-cols-[1.05fr_.95fr] gap-14 items-center">
        <div>
          <motion.div initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{duration:.6}} className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm font-semibold text-blue-700">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" /> Technology • Innovation • Security
          </motion.div>
          <motion.h1 initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.1}} className="mt-7 text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.02] text-[var(--text)]">
            Engineering <span className="text-gradient">technology.</span><br />
            Securing <span className="text-gradient">innovation.</span>
          </motion.h1>
          <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.2}} className="mt-7 max-w-2xl text-lg leading-8 text-[var(--text-soft)]">
            Hacker India builds practical digital solutions across AI, software, research and cybersecurity — turning ambitious ideas into useful technology.
          </motion.p>
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.3}} className="mt-9 flex flex-wrap gap-3">
            <a href="#services" className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 text-white px-5 py-3.5 font-semibold shadow-xl shadow-blue-600/20 hover:bg-blue-700 transition">
              Explore Services <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-xl glass px-5 py-3.5 font-semibold text-[var(--text)] hover:text-blue-600 transition">Contact Us</a>
          </motion.div>
        </div>

        <motion.div initial={{opacity:0,scale:.92}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.2}} className="relative">
          <div className="glass rounded-[2rem] p-5 sm:p-7 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-56 h-56 bg-blue-500/15 blur-3xl rounded-full" />
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-4 text-[var(--text)]">
              <span className="text-sm font-bold">Hacker India / Systems</span>
              <span className="text-xs text-blue-600 font-bold">LIVE</span>
            </div>
            <div className="h-[330px] sm:h-[390px] grid place-items-center relative">
              <div className="absolute w-64 h-64 rounded-full border border-blue-200/80" />
              <div className="absolute w-44 h-44 rounded-full border border-blue-300/60" />
              <div className="absolute w-24 h-24 rounded-full bg-blue-600/10 border border-blue-400/50 shadow-[0_0_70px_rgba(37,99,235,.22)]" />
              <div className="relative z-10 grid place-items-center w-20 h-20 rounded-2xl bg-white border border-blue-200 shadow-xl shadow-blue-500/15">
                <ShieldCheck className="text-blue-600" size={36} />
              </div>
              {[
                ["AI", "top-7 left-10"], ["DEV", "top-16 right-8"],
                ["CODE", "bottom-8 right-10"], ["R&D", "top-1/2 left-2"]
              ].map(([t,pos],i) => (
                <motion.div key={t} animate={{y:[0,-7,0]}} transition={{duration:3+i*.3,repeat:Infinity,ease:"easeInOut"}} className={`absolute ${pos} glass rounded-xl px-3 py-2 text-xs font-bold text-[var(--text)]`}>
                  {t}
                </motion.div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="rounded-xl bg-[var(--surface-soft)] p-3 text-[var(--text)]"><b className="block text-blue-700">01</b>Innovate</div>
              <div className="rounded-xl bg-[var(--surface-soft)] p-3 text-[var(--text)]"><b className="block text-blue-700">02</b>Build</div>
              <div className="rounded-xl bg-[var(--surface-soft)] p-3 text-[var(--text)]"><b className="block text-blue-700">03</b>Secure</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 sm:py-28 bg-[var(--bg)]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <Reveal><p className="section-kicker">About Hacker India</p></Reveal>
        <div className="mt-5 grid lg:grid-cols-[1fr_.8fr] gap-12 items-end">
          <Reveal delay={.05}><h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[var(--text)]">Technology with a purpose, <span className="text-blue-600">built for impact.</span></h2></Reveal>
          <Reveal delay={.1}><p className="text-[var(--text-soft)] leading-7">We combine engineering, research and security thinking to build practical digital systems. Our focus is simple: use emerging technology to solve meaningful problems.</p></Reveal>
        </div>
        <div className="mt-12 grid md:grid-cols-2 gap-5">
          {[
            ["Mission", "Build practical technology solutions that solve real-world problems."],
            ["Vision", "Create secure, intelligent and innovative digital solutions for the future."]
          ].map(([title,text],i) => (
            <Reveal delay={i*.08} key={title}>
              <div className="glass rounded-3xl p-7 sm:p-8 h-full">
                <div className="w-10 h-10 rounded-xl bg-blue-50 grid place-items-center text-blue-600 font-extrabold">{String(i+1).padStart(2,"0")}</div>
                <h3 className="mt-6 text-xl font-bold text-[var(--text)]">{title}</h3>
                <p className="mt-3 text-[var(--text-soft)] leading-7">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-24 sm:py-28 bg-[var(--surface-soft)] grid-bg">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <Reveal><p className="section-kicker">What we do</p></Reveal>
        <Reveal delay={.05}><div className="mt-4 max-w-2xl"><h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[var(--text)]">Capabilities that move ideas <span className="text-blue-600">forward.</span></h2><p className="mt-5 text-[var(--text-soft)] leading-7">From intelligent software to connected systems and security engineering, we build technology around real needs.</p></div></Reveal>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s,i) => {
            const Icon = s.icon;
            return (
              <Reveal delay={i*.06} key={s.title} className={s.featured ? "lg:col-span-1" : ""}>
                <motion.div whileHover={{y:-7}} className={`glass rounded-3xl p-7 h-full group transition ${s.featured ? "ring-1 ring-blue-200 shadow-blue-100/50" : ""}`}>
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-2xl grid place-items-center ${s.featured ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-600"}`}><Icon size={24}/></div>
                    <span className="text-xs font-bold text-[var(--muted)]">0{i+1}</span>
                  </div>
                  <h3 className="mt-7 text-xl font-bold text-[var(--text)]">{s.title}</h3>
                  <p className="mt-3 text-[var(--text-soft)] leading-7">{s.text}</p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Team() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  return (
    <section id="team" className="py-24 sm:py-28 bg-[var(--bg)]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <Reveal><p className="section-kicker">Our people</p></Reveal>
        <Reveal delay={.05}><h2 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-[var(--text)]">A team built around <span className="text-blue-600">curiosity.</span></h2></Reveal>
        <div className="mt-12 flex flex-wrap justify-center gap-8">
          {team.map((member, i) => (
            <Reveal delay={i*.06} key={member.name}>
              <div className="w-80">
                {expandedIndex === i ? (
                  <div className="glass rounded-3xl p-8 h-full flex flex-col justify-center text-center cursor-pointer hover:scale-105 transition ring-1 ring-blue-200 shadow-blue-100/50" onClick={() => setExpandedIndex(null)}>
                    <h3 className="text-2xl font-bold text-[var(--text)]">{member.name}</h3>
                    <p className="mt-4 text-blue-600 font-semibold">{member.role}</p>
                    <p className="mt-6 text-[var(--text-soft)] leading-7">{member.description}</p>
                    <p className="mt-6 italic text-[var(--muted)] text-sm">{member.quote}</p>
                    <p className="mt-8 text-xs text-[var(--muted)]">Click to close</p>
                  </div>
                ) : (
                  <div className="glass rounded-3xl p-8 h-full flex flex-col items-center text-center ring-1 ring-blue-200 shadow-blue-100/50">
                    <div className="w-40 h-40 rounded-full border-4 border-blue-600 overflow-hidden cursor-pointer hover:scale-110 transition shadow-lg shadow-blue-600/20" onClick={() => setExpandedIndex(i)}>
                      <img src={member.photo} alt={member.name} className="w-full h-full object-cover"/>
                    </div>
                    <h3 className="mt-6 text-xl font-bold text-[var(--text)]">{member.name}</h3>
                    <p className="mt-2 text-sm text-blue-600 font-bold">{member.role}</p>
                    <p className="mt-4 text-xs text-[var(--muted)]">Click photo for info</p>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const items = [
    ["Innovation", "We explore emerging technologies and turn ideas into practical systems."],
    ["Security", "Security thinking is integrated into how we design and build technology."],
    ["Research", "We value experimentation, evidence and technology-driven problem solving."],
    ["Impact", "We focus on solutions designed to work beyond the prototype stage."]
  ];
  return (
    <section className="py-24 sm:py-28 bg-slate-950 text-white overflow-hidden relative">
      <div className="absolute inset-0 opacity-20 grid-bg" />
      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
        <Reveal><p className="section-kicker">Why Hacker India</p></Reveal>
        <Reveal delay={.05}><h2 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight max-w-2xl">Build boldly. <span className="text-sky-400">Think securely.</span></h2></Reveal>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map(([title,text],i) => (
            <Reveal delay={i*.06} key={title}>
              <div className="rounded-3xl border border-white/10 bg-white/[.05] backdrop-blur p-6 h-full">
                <CheckCircle2 className="text-sky-400" size={22}/>
                <h3 className="mt-6 text-lg font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent,setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); setSent(true); e.currentTarget.reset(); };
  return (
    <section id="contact" className="py-24 sm:py-28 bg-[var(--bg)]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 grid lg:grid-cols-[.8fr_1.2fr] gap-12">
        <Reveal>
          <p className="section-kicker">Contact</p>
          <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-[var(--text)]">Let's build something <span className="text-blue-600">useful.</span></h2>
          <p className="mt-5 text-[var(--text-soft)] leading-7">Have an idea, challenge or collaboration in mind? Tell us what you're building.</p>
          <div className="mt-8 space-y-4 text-sm text-[var(--text-soft)]">
            <div className="flex gap-3 items-center"><Mail className="text-blue-600" size={19}/> hello@hackerindia.co</div>
            <div className="flex gap-3 items-center"><MapPin className="text-blue-600" size={19}/> India / Global</div>
          </div>
        </Reveal>
        <Reveal delay={.1}>
          <form onSubmit={submit} className="glass rounded-3xl p-6 sm:p-8">
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="text-sm font-semibold text-[var(--text)]">Name<input required className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3 outline-none focus:border-blue-500 text-[var(--text)]" placeholder="Your name"/></label>
              <label className="text-sm font-semibold text-[var(--text)]">Email<input required type="email" className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3 outline-none focus:border-blue-500 text-[var(--text)]" placeholder="you@example.com"/></label>
            </div>
            <label className="block mt-4 text-sm font-semibold text-[var(--text)]">Subject<input required className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3 outline-none focus:border-blue-500 text-[var(--text)]" placeholder="How can we help?"/></label>
            <label className="block mt-4 text-sm font-semibold text-[var(--text)]">Message<textarea required rows="5" className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3 outline-none focus:border-blue-500 resize-none text-[var(--text)]" placeholder="Tell us about your idea..."/></label>
            <button className="mt-5 w-full rounded-xl bg-blue-600 text-white py-3.5 font-semibold hover:bg-blue-700 transition">Send Message</button>
            {sent && <p className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-green-600"><CheckCircle2 size={17}/> Thank you. Your message has been received.</p>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-12 flex flex-col md:flex-row gap-8 justify-between">
        <div>
          <div className="flex items-center gap-3 font-extrabold text-white"><span className="grid place-items-center w-9 h-9 rounded-xl bg-blue-600">H</span> HACKER INDIA</div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">Technology, innovation and security for ideas that deserve to become real systems.</p>
        </div>
        <div className="flex gap-4">
          <a href="#home" aria-label="LinkedIn" className="hover:text-white"><Linkedin size={19}/></a>
          <a href="#home" aria-label="Instagram" className="hover:text-white"><Instagram size={19}/></a>
          <a href="#home" aria-label="GitHub" className="hover:text-white"><Github size={19}/></a>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-5 border-t border-white/10 text-xs text-slate-500">© 2026 Hacker India. All rights reserved.</div>
    </footer>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    const saved = localStorage.getItem("hackerindia-theme");
    if (saved) return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("hackerindia-theme", theme);
  }, [theme]);

  return (
    <>
      <Navbar theme={theme} setTheme={setTheme} />
      <main><Hero/><About/><Services/><Team/><WhyUs/><Contact/></main>
      <Footer />
    </>
  );
}