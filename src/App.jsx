import { useEffect, useState, useRef, useMemo } from 'react'
import {
  Github, Linkedin, Mail, Moon, Sun, Menu, X, ArrowUp, ArrowUpRight,
  Download, ExternalLink, Award, MapPin, GraduationCap, Command,
  Check, Copy, Code2, Layout, Server, Database, BrainCircuit, Wrench,
  ChevronRight, ChevronLeft, Search, ShieldCheck, Layers
} from 'lucide-react'
import {
  personal, socials, education, skills, experience, projects, achievements, certificates
} from './data.js'

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certificates', label: 'Credentials' },
  { id: 'contact', label: 'Contact' }
]

const SKILL_ICONS = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  brain: BrainCircuit,
  wrench: Wrench
}

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('in')
          io.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return ref
}

const Section = ({ id, index, title, subtitle, children }) => {
  const ref = useReveal()
  return (
    <section id={id} className="section">
      <div className="wrap reveal" ref={ref}>
        <header className="sec-head">
          <span className="sec-num">{index}</span>
          <div>
            <h2>{title}</h2>
            {subtitle && <p className="sec-sub">{subtitle}</p>}
          </div>
        </header>
        {children}
      </div>
    </section>
  )
}

const LinkBtn = ({ href, children, ...p }) =>
  href ? (
    <a className="btn ghost sm" href={href} target="_blank" rel="noreferrer" {...p}>
      {children}
    </a>
  ) : (
    <span className="btn ghost sm disabled" aria-disabled="true" title="Repository / Live link will be added soon">
      {children} · Coming Soon
    </span>
  )

function ProjectBlueprint({ project }) {
  if (project.image) {
    return <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
  }
  const palettes = {
    emerald: { a: '#10B981', b: '#059669', tag: 'SUSTAINABILITY // ML PIPELINE' },
    indigo: { a: '#6366F1', b: '#4F46E5', tag: 'OFFLINE-FIRST // COGNITIVE UI' },
    amber: { a: '#F59E0B', b: '#D97706', tag: 'LOCAL-FIRST // RETAIL OS' },
    sky: { a: '#0EA5E9', b: '#0284C7', tag: 'EXPLAINABLE AI // SHAP + LLM' }
  }
  const pal = palettes[project.theme] || palettes.sky

  return (
    <div className={`blueprint bp-${project.theme || 'sky'}`} aria-hidden="true">
      <svg viewBox="0 0 400 225" className="bp-svg">
        <defs>
          <pattern id={`grid-${project.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="225" fill={`url(#grid-${project.id})`} />
        <g stroke={pal.a} strokeOpacity="0.45" strokeWidth="1.5" fill="none">
          <path d="M 64 112 C 120 112, 130 64, 195 64" />
          <path d="M 64 112 C 120 112, 130 160, 195 160" />
          <path d="M 205 64 C 265 64, 275 112, 336 112" />
          <path d="M 205 160 C 265 160, 275 112, 336 112" />
        </g>
        <rect x="34" y="92" width="60" height="40" rx="8" fill="var(--card)" stroke={pal.a} strokeWidth="1.5" />
        <rect x="165" y="44" width="70" height="40" rx="8" fill="var(--card)" stroke={pal.a} strokeWidth="1.5" />
        <rect x="165" y="140" width="70" height="40" rx="8" fill="var(--card)" stroke={pal.b} strokeWidth="1.5" />
        <rect x="306" y="92" width="60" height="40" rx="8" fill={pal.a} fillOpacity="0.16" stroke={pal.a} strokeWidth="1.5" />
        <circle cx="64" cy="112" r="5" fill={pal.a} />
        <circle cx="200" cy="64" r="5" fill={pal.a} />
        <circle cx="200" cy="160" r="5" fill={pal.b} />
        <circle cx="336" cy="112" r="6" fill={pal.a} />
      </svg>
      <div className="bp-overlay">
        <span className="bp-tag" style={{ borderColor: pal.a, color: pal.a }}>{pal.tag}</span>
        <span className="bp-title">{project.title}</span>
      </div>
    </div>
  )
}

function Nav({ theme, setTheme, onOpenCmd }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const io = new IntersectionObserver(
      es => es.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -52% 0px' }
    )
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id)
      el && io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="nav">
      <div className="scroll-bar" style={{ width: `${progress}%` }} aria-hidden="true" />
      <div className="wrap navin">
        <a href="#top" className="logo" aria-label="Home">
          <span className="logo-mark">RW</span>
          <span className="logo-text">Rutuja<span className="dot">.</span></span>
        </a>

        <nav className={open ? 'links open' : 'links'} aria-label="Primary">
          {NAV.map(n => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={active === n.id ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="cmd-trigger"
            onClick={onOpenCmd}
            aria-label="Open quick navigation palette"
            title="Quick Jump (Ctrl+K / ⌘K)"
          >
            <Command size={14} />
            <span>Jump</span>
            <kbd>⌘K</kbd>
          </button>
          <button
            className="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            className="icon menu"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  )
}

function Hero({ onCopyEmail, copied, onSelectProject }) {
  const [idx, setIdx] = useState(2) // Default to Dukivo (index 2)
  const featured = projects[idx] || projects[0]

  const prev = () => setIdx(i => (i - 1 + projects.length) % projects.length)
  const next = () => setIdx(i => (i + 1) % projects.length)

  return (
    <section id="top" className="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="wrap herogrid">
        <div className="hero-copy">
          <div className="status-pill">
            <span className="pulse-dot" />
            <span>{personal.roleBadge}</span>
          </div>

          <h1>
            {personal.name.split(' ')[0]}{' '}
            <span className="serif-italic">{personal.name.split(' ')[1]}</span>
          </h1>

          <p className="tag">{personal.headline}</p>
          <p className="lead">{personal.intro}</p>

          <div className="row">
            <a className="btn primary" href="#projects">
              Explore Selected Work <ArrowUpRight size={17} />
            </a>
            <a className="btn ghost" href={personal.resume} download>
              <Download size={16} /> Resume
            </a>
            <button className="btn ghost" onClick={onCopyEmail} type="button">
              {copied ? <Check size={16} className="txt-ok" /> : <Copy size={16} />}
              {copied ? 'Email Copied' : 'Copy Email'}
            </button>
          </div>

          <div className="hero-metrics">
            {personal.highlights.map(h => (
              <div className="metric-item" key={h.label}>
                <span className="metric-val">{h.value}</span>
                <span className="metric-lbl">{h.label}</span>
                <span className="metric-sub">{h.sub}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Featured Project Spotlight Switcher */}
        <aside className="hero-visual" aria-label="Featured project spotlight">
          <div className="orbit-card featured-panel">
            <div className="orbit-head">
              <span className="dots"><i /><i /><i /></span>
              <div className="spotlight-controls">
                <span className="mono-xs">0{idx + 1} / 0{projects.length}</span>
                <button type="button" className="mini-nav-btn" onClick={prev} aria-label="Previous project">
                  <ChevronLeft size={14} />
                </button>
                <button type="button" className="mini-nav-btn" onClick={next} aria-label="Next project">
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

            <div className="featured-content">
              <div className="featured-top-row">
                <span className="featured-kicker">{featured.category} SYSTEM · {featured.year}</span>
                <div className="spotlight-dots" role="tablist" aria-label="Select spotlight project">
                  {projects.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      className={i === idx ? 's-dot active' : 's-dot'}
                      onClick={() => setIdx(i)}
                      aria-label={`Show ${p.title}`}
                    />
                  ))}
                </div>
              </div>

              <h2>{featured.title}<span className="featured-period">.</span></h2>
              <p className="featured-desc">{featured.tagline}</p>

              <div className="featured-tags">
                {featured.stack.slice(0, 4).map(t => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              <div className="featured-cta-row">
                <button
                  type="button"
                  className="featured-link-btn"
                  onClick={() => onSelectProject(featured)}
                >
                  Inspect Case Study <ArrowUpRight size={16} />
                </button>
              </div>
            </div>

            <div className="orbit-foot">
              <a href={socials.github} target="_blank" rel="noreferrer" className="mini-link"><Github size={14} /> GitHub</a>
              <a href={socials.linkedin} target="_blank" rel="noreferrer" className="mini-link"><Linkedin size={14} /> LinkedIn</a>
              <a href={`mailto:${personal.email}`} className="mini-link"><Mail size={14} /> Direct Mail</a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}

const About = () => (
  <Section
    id="about"
    index="01"
    title="About & Academic Foundation"
    subtitle="Engineering resilient software and interpretable machine learning systems."
  >
    <div className="two">
      <div className="prose">
        {personal.about.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <aside className="card edu">
        <div className="edu-top">
          <div className="badge-icon">
            <GraduationCap size={20} />
          </div>
          <span className="mono-xs">EDUCATION // 2023 – 2027</span>
        </div>
        <h3>{education.school}</h3>
        <p className="edu-deg">{education.degree}</p>
        <div className="edu-meta">
          <div>
            <span className="meta-k">Graduation</span>
            <span className="meta-v">{education.graduation}</span>
          </div>
          <div>
            <span className="meta-k">CGPA</span>
            <span className="meta-v">{education.cgpa}</span>
          </div>
          <div>
            <span className="meta-k">Location</span>
            <span className="meta-v"><MapPin size={13} /> {personal.location}</span>
          </div>
        </div>
        <div className="chips">
          {education.focus.map(f => (
            <span key={f} className="chip">{f}</span>
          ))}
        </div>
      </aside>
    </div>
  </Section>
)

const Skills = () => (
  <Section
    id="skills"
    index="02"
    title="Technical Stack"
    subtitle="Languages, frameworks, data layers, and AI tooling used across production and hackathon builds."
  >
    <div className="grid3">
      {skills.map(s => {
        const IconComp = SKILL_ICONS[s.icon] || Layers
        return (
          <div className="card skill-card" key={s.group}>
            <div className="skill-badge-row">
              <span className="skill-num-pill">
                <IconComp size={15} />
                <span>{s.num}</span>
              </span>
            </div>
            <h3>{s.group}</h3>
            <div className="chips">
              {s.items.map(i => (
                <span key={i} className="chip">{i}</span>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  </Section>
)

const Experience = () => (
  <Section
    id="experience"
    index="03"
    title="Experience & Programs"
    subtitle="Structured industry fellowships and virtual engineering internships."
  >
    <div className="timeline">
      {experience.map(e => (
        <article className="card exp-card" key={e.title}>
          <div className="exp-head">
            <div>
              <span className="pill-tag">{e.type}</span>
              <h3>{e.title}</h3>
              <p className="exp-org">{e.org}</p>
            </div>
            <span className="mono-xs">{e.date}</span>
          </div>
          <p className="exp-desc">{e.description}</p>
          <div className="exp-foot">
            <div className="chips">
              {e.tags.map(t => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
            {e.link && (
              <LinkBtn href={e.link}>
                View Credential <ExternalLink size={14} />
              </LinkBtn>
            )}
          </div>
        </article>
      ))}
    </div>
  </Section>
)

function Projects({ onSelectProject }) {
  const cats = ['All', ...new Set(projects.map(p => p.category))]
  const [f, setF] = useState('All')
  const visible = projects.filter(p => f === 'All' || p.category === f)

  return (
    <Section
      id="projects"
      index="04"
      title="Selected Projects"
      subtitle="Full-stack platforms, offline-first systems, and explainable AI applications."
    >
      <div className="row filters" role="tablist" aria-label="Filter projects by category">
        {cats.map(c => (
          <button
            key={c}
            role="tab"
            aria-selected={f === c}
            className={f === c ? 'pill on' : 'pill'}
            onClick={() => setF(c)}
          >
            {c === 'All' ? `All (${projects.length})` : c}
          </button>
        ))}
      </div>

      <div className="grid2">
        {visible.map(p => (
          <article className="card project" key={p.id}>
            <div className="shot" onClick={() => onSelectProject(p)} role="button" tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && onSelectProject(p)}
              aria-label={`Inspect ${p.title} architecture and case study`}>
              <ProjectBlueprint project={p} />
            </div>

            <div className="proj-meta-row">
              <span className="pill-tag">{p.category}</span>
              <span className="mono-xs">{p.year}</span>
            </div>

            <h3>{p.title}</h3>
            <p className="tagline">{p.tagline}</p>
            <p className="proj-prob"><strong>Problem:</strong> {p.problem}</p>

            <div className="chips">
              {p.stack.map(s => (
                <span key={s} className="chip">{s}</span>
              ))}
            </div>

            <div className="row proj-actions">
              <button className="btn primary sm" type="button" onClick={() => onSelectProject(p)}>
                Case Study <ChevronRight size={15} />
              </button>
              <LinkBtn href={p.github}>
                <Github size={14} /> Code
              </LinkBtn>
              <LinkBtn href={p.demo}>
                <ExternalLink size={14} /> Demo
              </LinkBtn>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

const Achievements = () => (
  <Section
    id="achievements"
    index="05"
    title="Honors & Competitive Milestones"
    subtitle="National hackathon finals and global algorithmic rankings."
  >
    <div className="grid3">
      {achievements.map(a => (
        <article className="card ach" key={a.label}>
          <span className="ach-badge">{a.badge}</span>
          <div className="big">
            {a.prefix && <span className="big-pre">{a.prefix}</span>}
            {a.metric}
          </div>
          <h3>{a.label}</h3>
          <p>{a.detail}</p>
        </article>
      ))}
    </div>
  </Section>
)

function Certificates() {
  const [sel, setSel] = useState(null)
  useEffect(() => {
    const k = e => e.key === 'Escape' && setSel(null)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])

  return (
    <Section
      id="certificates"
      index="06"
      title="Certifications & Fellowships"
      subtitle="Verified programs in artificial intelligence and strategic leadership."
    >
      <div className="grid2">
        {certificates.map(c => (
          <button
            className="card cert"
            key={c.name}
            onClick={() => setSel(c)}
            aria-label={`Preview ${c.name}`}
          >
            <div className="shot cert-shot">
              <img src={c.image} alt={c.name} loading="lazy" />
              <span className="cert-zoom-badge">
                <ShieldCheck size={14} /> Inspect Credential
              </span>
            </div>
            <div className="cert-body">
              <div className="cert-top-meta">
                <span className="pill-tag">{c.issuer}</span>
                <span className="mono-xs">{c.date}</span>
              </div>
              <h3>{c.name}</h3>
              <p className="muted">{c.date}</p>
            </div>
          </button>
        ))}
      </div>

      {sel && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={sel.name} onClick={() => setSel(null)}>
          <div className="mbox" onClick={e => e.stopPropagation()}>
            <button className="icon close" onClick={() => setSel(null)} aria-label="Close preview">
              <X size={18} />
            </button>
            <div className="shot big">
              <img src={sel.image} alt={sel.name} />
            </div>
            <div className="proj-meta-row">
              <span className="pill-tag">{sel.issuer}</span>
              <span className="mono-xs">{sel.date}</span>
            </div>
            <h3>{sel.name}</h3>
            {sel.skills && (
              <div className="chips">
                {sel.skills.map(sk => (
                  <span key={sk} className="chip">{sk}</span>
                ))}
              </div>
            )}
            <div className="row">
              <LinkBtn href={sel.url}>Verify Credential</LinkBtn>
            </div>
          </div>
        </div>
      )}
    </Section>
  )
}

function Contact({ onCopyEmail, copied }) {
  const [st, setSt] = useState('idle')
  const [err, setErr] = useState({})
  const enc = d => new URLSearchParams(d).toString()

  async function submit(e) {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.target))
    const er = {}
    if (!d.name.trim()) er.name = 'Please enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(d.email)) er.email = 'Please enter a valid email address.'
    if (!d.subject.trim()) er.subject = 'Please add a subject.'
    if (d.message.trim().length < 10) er.message = 'Please write at least 10 characters.'
    setErr(er)
    if (Object.keys(er).length) return
    setSt('sending')
    try {
      const r = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: enc({ 'form-name': 'contact', ...d })
      })
      if (!r.ok) throw new Error()
      setSt('ok')
      e.target.reset()
    } catch {
      setSt('fail')
    }
  }

  const Field = ({ n, label, area, type = 'text', placeholder }) => (
    <div className="field">
      <label htmlFor={n}>{label}</label>
      {area ? (
        <textarea
          id={n}
          name={n}
          rows="4"
          placeholder={placeholder}
          aria-invalid={!!err[n]}
          aria-describedby={`${n}-e`}
        />
      ) : (
        <input
          id={n}
          name={n}
          type={type}
          placeholder={placeholder}
          aria-invalid={!!err[n]}
          aria-describedby={`${n}-e`}
        />
      )}
      <span id={`${n}-e`} className="err" role="alert">
        {err[n]}
      </span>
    </div>
  )

  return (
    <Section
      id="contact"
      index="07"
      title="Let’s Build Together"
      subtitle="Open to software engineering internships, AI/ML research roles, and hackathon teams."
    >
      <div className="two">
        <div className="contact-info">
          <div className="avail-card">
            <span className="pulse-dot" />
            <span>{personal.availability}</span>
          </div>
          <p className="lead">
            Whether you’re hiring for an engineering role, forming a team for an upcoming buildathon, or want to discuss explainable AI and offline-first web systems, my inbox is open.
          </p>

          <ul className="clist">
            <li>
              <Mail size={17} />
              <a href={`mailto:${personal.email}`}>{personal.email}</a>
              <button className="copy-mini" type="button" onClick={onCopyEmail} aria-label="Copy email address">
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </li>
            <li>
              <Linkedin size={17} />
              <a href={socials.linkedin} target="_blank" rel="noreferrer">
                linkedin.com/in/rutuja-waghmare
              </a>
            </li>
            <li>
              <Github size={17} />
              <a href={socials.github} target="_blank" rel="noreferrer">
                github.com/RutujaWaghmare-21
              </a>
            </li>
          </ul>
        </div>

        <form
          name="contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={submit}
          noValidate
          className="card"
        >
          <input type="hidden" name="form-name" value="contact" />
          <p className="hp" aria-hidden="true">
            <label>
              Leave this empty <input name="bot-field" tabIndex="-1" autoComplete="off" />
            </label>
          </p>
          <Field n="name" label="Full name" placeholder="Ada Lovelace" />
          <Field n="email" label="Email address" type="email" placeholder="ada@example.com" />
          <Field n="subject" label="Subject" placeholder="Internship Opportunity / Collaboration" />
          <Field n="message" label="Message" area placeholder="Tell me about your team, project, or role..." />
          <button className="btn primary" disabled={st === 'sending'}>
            {st === 'sending' ? 'Sending…' : 'Send Message'}
          </button>
          <p role="status" className={st === 'ok' ? 'ok' : 'err'}>
            {st === 'ok' && 'Message received! Thank you—I will get back to you soon.'}
            {st === 'fail' && 'Could not send via form right now. Please email me directly above.'}
          </p>
        </form>
      </div>
    </Section>
  )
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const onKey = e => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [project, onClose])

  if (!project) return null

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={project.title} onClick={onClose}>
      <div className="mbox case-box" onClick={e => e.stopPropagation()}>
        <button className="icon close" onClick={onClose} aria-label="Close case study">
          <X size={18} />
        </button>

        <div className="shot">
          <ProjectBlueprint project={project} />
        </div>

        <div className="proj-meta-row">
          <span className="pill-tag">{project.category} System</span>
          <span className="mono-xs">{project.year}</span>
        </div>

        <h2>{project.title}</h2>
        <p className="tagline">{project.tagline}</p>

        <div className="case-grid">
          <div className="case-block">
            <h4>The Challenge</h4>
            <p>{project.problem}</p>
          </div>
          <div className="case-block">
            <h4>Engineering Approach</h4>
            <p>{project.solution}</p>
          </div>
        </div>

        <h4>Key Capabilities</h4>
        <ul className="case-list">
          {project.features.map(feat => (
            <li key={feat}>{feat}</li>
          ))}
        </ul>

        <h4>Architecture & Stack</h4>
        <div className="chips">
          {project.stack.map(s => (
            <span key={s} className="chip">{s}</span>
          ))}
        </div>

        <div className="row" style={{ marginTop: 24 }}>
          <LinkBtn href={project.github}>
            <Github size={15} /> Source Code
          </LinkBtn>
          <LinkBtn href={project.demo}>
            <ExternalLink size={15} /> Live Deployment
          </LinkBtn>
        </div>
      </div>
    </div>
  )
}

function CommandPalette({ open, onClose, onSelectProject, onCopyEmail, toggleTheme, theme }) {
  const [q, setQ] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) {
      setQ('')
      setTimeout(() => inputRef.current?.focus(), 20)
    }
  }, [open])

  const items = useMemo(() => {
    const base = [
      ...NAV.map(n => ({
        id: `nav-${n.id}`,
        group: 'Navigation',
        label: `Go to ${n.label}`,
        action: () => {
          document.getElementById(n.id)?.scrollIntoView({ behavior: 'smooth' })
          onClose()
        }
      })),
      ...projects.map(p => ({
        id: `proj-${p.id}`,
        group: 'Projects',
        label: `Inspect Case Study: ${p.title}`,
        action: () => {
          onClose()
          onSelectProject(p)
        }
      })),
      {
        id: 'act-email',
        group: 'Actions',
        label: `Copy Email (${personal.email})`,
        action: () => {
          onCopyEmail()
          onClose()
        }
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        action: () => {
          toggleTheme()
          onClose()
        }
      },
      {
        id: 'act-github',
        group: 'External',
        label: 'Open GitHub Profile',
        action: () => {
          window.open(socials.github, '_blank', 'noreferrer')
          onClose()
        }
      },
      {
        id: 'act-linkedin',
        group: 'External',
        label: 'Open LinkedIn Profile',
        action: () => {
          window.open(socials.linkedin, '_blank', 'noreferrer')
          onClose()
        }
      }
    ]
    if (!q.trim()) return base
    const lower = q.toLowerCase()
    return base.filter(i => i.label.toLowerCase().includes(lower) || i.group.toLowerCase().includes(lower))
  }, [q, theme, onClose, onSelectProject, onCopyEmail, toggleTheme])

  if (!open) return null

  return (
    <div className="modal cmd-modal" role="dialog" aria-modal="true" aria-label="Quick command palette" onClick={onClose}>
      <div className="cmd-box" onClick={e => e.stopPropagation()}>
        <div className="cmd-input-row">
          <Search size={17} />
          <input
            ref={inputRef}
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Type a section, project, or action..."
            aria-label="Search commands"
          />
          <button className="kbd-btn" onClick={onClose}>ESC</button>
        </div>
        <div className="cmd-list">
          {items.length === 0 ? (
            <p className="cmd-empty">No matching commands found.</p>
          ) : (
            items.map(it => (
              <button key={it.id} className="cmd-item" onClick={it.action}>
                <span className="cmd-grp">{it.group}</span>
                <span className="cmd-lbl">{it.label}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'light'
    } catch {
      return 'light'
    }
  })
  const [top, setTop] = useState(false)
  const [cmdOpen, setCmdOpen] = useState(false)
  const [activeProject, setActiveProject] = useState(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {}
  }, [theme])

  useEffect(() => {
    const s = () => setTop(window.scrollY > 600)
    window.addEventListener('scroll', s, { passive: true })
    return () => window.removeEventListener('scroll', s)
  }, [])

  useEffect(() => {
    const onKey = e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdOpen(v => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(personal.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2400)
  }

  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Nav theme={theme} setTheme={setTheme} onOpenCmd={() => setCmdOpen(true)} />
      <main>
        <Hero onCopyEmail={handleCopyEmail} copied={copied} onSelectProject={setActiveProject} />
        <About />
        <Skills />
        <Experience />
        <Projects onSelectProject={setActiveProject} />
        <Achievements />
        <Certificates />
        <Contact onCopyEmail={handleCopyEmail} copied={copied} />
      </main>
      <footer className="foot">
        <div className="wrap foot-in">
          <span>© {new Date().getFullYear()} {personal.name}</span>
          <span className="mono-xs">Engineered with React & Vite · Press ⌘K to jump</span>
        </div>
      </footer>

      {top && (
        <button
          className="icon totop"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          <ArrowUp size={18} />
        </button>
      )}

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onSelectProject={setActiveProject}
        onCopyEmail={handleCopyEmail}
        toggleTheme={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))}
        theme={theme}
      />
    </>
  )
}
