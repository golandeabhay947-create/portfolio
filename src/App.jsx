import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  Award,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  ExternalLink,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Rocket,
  Send,
  Sparkles,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { achievements, certifications, education, profile, projects, skillGroups } from './portfolioData';
import './styles.css';

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Stack', href: '/stack' },
  { label: 'Experience', href: '/experience' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
];

const pageInfo = {
  '/': ['Home', 'Abhay Golande — Full Stack Developer & IT Engineer'],
  '/about': ['About', 'About Abhay Golande — Full Stack Developer & IT Engineer'],
  '/stack': ['Stack', 'Technology Stack — Abhay Golande'],
  '/experience': ['Experience', 'Experience & Education — Abhay Golande'],
  '/projects': ['Projects', 'Selected Work & Projects — Abhay Golande'],
  '/contact': ['Contact', 'Contact Abhay Golande'],
};

// Smooth navigation helper that maintains multi-page URLs and history
function navigate(href) {
  if (href.startsWith('/')) {
    const url = new URL(href, window.location.origin);
    if (url.pathname !== window.location.pathname) {
      window.history.pushState({}, '', url.pathname + url.hash);
      window.dispatchEvent(new PopStateEvent('popstate'));
      if (url.hash) {
        setTimeout(() => {
          document.querySelector(url.hash)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    } else if (url.hash) {
      document.querySelector(url.hash)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
  }
  window.location.href = href;
}

// Custom internal link component for instant transitions without page reload
function Link({ href, children, className = '', ...props }) {
  const handleClick = (e) => {
    if (
      props.target === '_blank' ||
      href.startsWith('http') ||
      href.startsWith('mailto:') ||
      href.endsWith('.docx')
    ) {
      return;
    }
    e.preventDefault();
    navigate(href);
  };
  return (
    <a href={href} onClick={handleClick} className={className} {...props}>
      {children}
    </a>
  );
}

// Scroll-triggered entrance animation with intersection observer
function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${
        delay ? `reveal-delay-${delay}` : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

// Brand Watermark for Cards & Sections
function BrandWatermark() {
  return (
    <div className="card-watermark" aria-hidden="true">
      <img className="logo-for-dark" src="/assets/logo-dark.png" alt="" loading="lazy" />
      <img className="logo-for-light" src="/assets/logo-clean.png" alt="" loading="lazy" />
    </div>
  );
}

// Theme Toggle Button (Dark <-> White)
function ThemeToggle({ theme, onToggle }) {
  const isLight = theme === 'light';
  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${isLight ? 'dark' : 'white'} mode`}
      title={`Switch to ${isLight ? 'dark' : 'white'} mode`}
    >
      {isLight ? <Moon size={16} /> : <Sun size={16} />}
      <span className="theme-toggle-text">{isLight ? 'Dark' : 'White'}</span>
    </button>
  );
}

// Site Header with brand logo & uniform navigation
function Header({ active, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label="Abhay Golande Home">
          <div className="brand-logo-mark">
            <img className="logo-for-dark" src="/assets/logo-dark.png" alt="Abhay Golande Brand Mark" />
            <img className="logo-for-light" src="/assets/logo-clean.png" alt="Abhay Golande Brand Mark" />
          </div>
          <div className="brand-text-wrap">
            <span className="brand-name">Abhay Golande</span>
            <span className="brand-tag">Full Stack · IT Engineering</span>
          </div>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              className={`nav-link ${active === item.href ? 'active' : ''}`}
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <Link className="header-cta" href="/contact">
            Let’s connect <ArrowRight size={14} />
          </Link>
        </div>

        <div className="mobile-header-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              onClick={closeMenu}
              className={`nav-link ${active === item.href ? 'active' : ''}`}
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
          <div className="mobile-nav-actions">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <Link className="header-cta" onClick={closeMenu} href="/contact">
              Let’s connect <ArrowRight size={14} />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

// Site Footer with brand logo & uniform links
function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link className="footer-brand" href="/" aria-label="Back to home">
              <div className="brand-logo-mark">
                <img className="logo-for-dark" src="/assets/logo-dark.png" alt="Abhay Golande" />
                <img className="logo-for-light" src="/assets/logo-clean.png" alt="Abhay Golande" />
              </div>
              <div className="brand-text-wrap">
                <span className="brand-name">Abhay Golande</span>
                <span className="brand-tag">Full Stack · IT Engineering</span>
              </div>
            </Link>
            <div className="footer-note">Building thoughtful software, one idea at a time.</div>
          </div>
          <div className="footer-links">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Abhay Golande · Pune, Maharashtra, India</span>
          <div className="social-links">
            <a
              className="social-link"
              href={profile.github}
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
            >
              <Code2 size={16} />
            </a>
            <a
              className="social-link"
              href={profile.linkedin}
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
            >
              <BriefcaseBusiness size={16} />
            </a>
            <a className="social-link" href={`mailto:${profile.email}`} aria-label="Email">
              <Mail size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Common Sub-Page Hero Banner with brand watermark
function PageHero({ eyebrow, title, description }) {
  return (
    <section className="page-hero">
      <div className="container">
        <Reveal>
          <div className="page-hero-card">
            <BrandWatermark />
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              {eyebrow}
            </span>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Landmark Techedge Featured Experience Highlight
function LandmarkFeature({ timeline = false }) {
  return (
    <article className={`surface-card landmark-feature ${timeline ? 'timeline-card' : ''}`}>
      <BrandWatermark />
      <div className="landmark-topline">
        <span className="landmark-company-mark">
          <BriefcaseBusiness size={20} />
        </span>
        <span className="current-badge">
          <span className="pulse-dot" />
          Currently working here <b>Internship</b>
        </span>
      </div>

      <div className="landmark-heading">
        <div>
          <span className="landmark-kicker">Featured experience · Landmark Techedge</span>
          <h2>Web &amp; UI/UX Development</h2>
          <p>
            October 2026 – Present <span>·</span> Product design &amp; frontend engineering
          </p>
        </div>
        <span className="landmark-orbit" aria-hidden="true">
          <Sparkles size={22} />
        </span>
      </div>

      <div className="landmark-projects">
        <div className="landmark-project">
          <span className="landmark-project-icon">
            <Layers3 size={18} />
          </span>
          <div>
            <b>Project 1 · TRIO HMS</b>
            <p>Hospital management system</p>
            {timeline && (
              <ul>
                <li>Designing UI/UX and developing web interfaces for hospital operations.</li>
                <li>Refining responsive frontend components to maximize usability.</li>
                <li>Contributing to selected backend development tasks with the engineering team.</li>
              </ul>
            )}
            <Link href="/projects#trio-hms">
              Explore project <ArrowRight size={13} />
            </Link>
          </div>
        </div>

        <div className="landmark-project">
          <span className="landmark-project-icon cyan">
            <Sparkles size={18} />
          </span>
          <div>
            <b>Project 2 · JBT Trader</b>
            <p>Industrial grease &amp; trading platform</p>
            {timeline && (
              <ul>
                <li>Designing and engineering an animated, highly interactive customer portal.</li>
                <li>Building smooth-scroll effects, interface animations, and custom transitions.</li>
                <li>Elevating the brand experience through responsive digital visual storytelling.</li>
              </ul>
            )}
            <Link href="/projects#jbt-trader">
              Explore project <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

// Project Artwork with Rich SVG Preview Image & Category Badge
function ProjectArtwork({ project }) {
  const hasImage = Boolean(project.image);

  return (
    <div className={`project-visual visual-${project.visual || 'default'}`} aria-hidden="true">
      {hasImage && (
        <div className="project-preview-wrap">
          <img
            src={project.image}
            alt={project.title}
            className="project-preview-img"
            loading="lazy"
          />
          <div className="project-preview-glass" />
        </div>
      )}
      <div className="project-visual-meta">
        <span className="visual-sublabel">{project.type.toUpperCase()}</span>
        <strong>{project.title}</strong>
      </div>
      <span className="visual-spark">
        <ArrowDownRight size={22} />
      </span>
    </div>
  );
}

// Project Card with Brand Watermark & Smooth Hover Transitions
function ProjectCard({ project, index = 0 }) {
  return (
    <Reveal delay={(index % 3) + 1}>
      <article
        className={`surface-card project-card ${project.featured ? 'project-featured' : ''}`}
        id={project.id}
      >
        <BrandWatermark />
        <ProjectArtwork project={project} />
        <span className="project-type">{project.type}</span>
        <h2>{project.title}</h2>
        <p>{project.description}</p>
        <div className="project-tags">
          {project.stack
            .split(' · ')
            .slice(0, 4)
            .map((tag) => (
              <span className="chip" key={tag}>
                {tag}
              </span>
            ))}
        </div>
        <div className="project-stack">{project.stack}</div>
        {project.href ? (
          <a
            className="text-link"
            href={project.href}
            target="_blank"
            rel="noreferrer"
          >
            {project.linkLabel || 'View project'} <ExternalLink size={14} />
          </a>
        ) : (
          <span className="text-link project-status">
            {project.linkLabel || 'Project details'} <Sparkles size={14} />
          </span>
        )}
      </article>
    </Reveal>
  );
}

// Global Call to Action Strip
function CallToAction() {
  return (
    <Reveal>
      <section className="cta-strip">
        <BrandWatermark />
        <div>
          <h2>Have an interesting problem to solve?</h2>
          <p>I’d love to hear what you’re building and discuss how I can contribute.</p>
        </div>
        <Link className="button button-primary" href="/contact">
          Start a conversation <ArrowRight size={15} />
        </Link>
      </section>
    </Reveal>
  );
}

// Home modules
const modules = [
  {
    href: '/about',
    title: 'A little about me',
    text: 'The engineer behind the interfaces: my journey, design perspective, and goals.',
    icon: Sparkles,
  },
  {
    href: '/stack',
    title: 'Tools I work with',
    text: 'A practical toolkit spanning frontend, backend, product design, and interactive motion.',
    icon: Layers3,
    tags: ['React', 'Tailwind', 'Node.js', 'Figma'],
  },
  {
    href: '/experience',
    title: 'My journey so far',
    text: 'Internship at Landmark Techedge, hackathons, and real-world milestones.',
    icon: BriefcaseBusiness,
  },
  {
    href: '/projects',
    title: 'Selected projects',
    text: 'A closer look at production web applications and interactive experiments.',
    icon: Code2,
  },
  {
    href: '/contact',
    title: 'Let’s make something',
    text: 'Open to entry-level software engineering roles, internships, and collaborations.',
    icon: MessageCircle,
  },
];

// 1. HOME ROUTE
function Home() {
  return (
    <main>
      {/* Hero Section with Directly Integrated Hero Image & Glow */}
      <section className="hero">
        <div className="container">
          <div className="hero-panel">
            <div className="hero-copy">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Full Stack Developer · IT Engineering
              </span>
              <h1>
                Designing the <span className="gradient-text">web in motion.</span>
              </h1>
              <p>
                I’m Abhay Golande, an IT Engineering student and Full Stack Developer currently
                interning at Landmark Techedge. I build scalable full-stack applications, intuitive
                interfaces, and memorable interactive web experiences.
              </p>
              <div className="hero-actions">
                <Link className="button button-primary" href="/projects">
                  View my work <ArrowRight size={16} />
                </Link>
                <Link className="button button-secondary" href="/contact">
                  Hire me <Send size={15} />
                </Link>
              </div>
              <div className="hero-footnote">
                <span className="pulse-dot" />
                Currently interning at Landmark Techedge
              </div>
            </div>

            {/* Direct Hero Image Showcase with Radial Mask & Cyan Aura */}
            <div className="hero-visual-showcase">
              <div className="hero-visual-frame">
                <div className="hero-glow-aura" />
                <img
                  className="hero-image-direct"
                  src="/assets/hero.png"
                  alt="Abhay Golande Development Workspace"
                  loading="eager"
                />
                <div className="hero-floating-badge hero-badge-top">
                  <Sparkles size={14} /> Full Stack &amp; Web Motion
                </div>
                <div className="hero-floating-badge hero-badge-bottom">
                  <span className="pulse-dot" /> Landmark Techedge Intern
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Landmark Techedge Highlight */}
      <div className="container featured-experience-wrap">
        <Reveal>
          <LandmarkFeature />
        </Reveal>
      </div>

      {/* Metrics Highlights */}
      <div className="container metrics" aria-label="Portfolio highlights">
        {[
          { value: '9.33', label: 'B.E. CGPA (SPPU)', badge: 'Academic Top Rank', icon: Award },
          { value: '6+', label: 'Projects Built', badge: 'Full Stack & AI', icon: Code2 },
          { value: '24 hr', label: 'SIH Hackathon Sprint', badge: 'National Finalist', icon: Rocket },
          { value: '2027', label: 'Graduation Year', badge: 'IIIT Pune (SPPU)', icon: GraduationCap },
        ].map((item, index) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.label} delay={(index % 4) + 1}>
              <div className="metric-card">
                <BrandWatermark />
                <div className="metric-top">
                  <span className="metric-icon-wrap">
                    <Icon size={18} />
                  </span>
                  <span className="metric-badge">{item.badge}</span>
                </div>
                <span className="metric-value">{item.value}</span>
                <span className="metric-label">{item.label}</span>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* Exploration Modules */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-dot" />
                  Explore the portfolio
                </span>
                <h2>Everything I bring to the table.</h2>
              </div>
              <p>
                A quick tour through my background, technical toolkit, experience, and the work I’m
                proud to share.
              </p>
            </div>
          </Reveal>
          <div className="module-grid">
            {modules.map(({ href, title, text, icon: Icon, tags }, index) => (
              <Reveal key={href} delay={(index % 3) + 1}>
                <article className="module-card">
                  <BrandWatermark />
                  <div className="module-top">
                    <span className="module-icon">
                      <Icon size={21} />
                    </span>
                    <span className="module-number">0{index + 1} / 05</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  {tags && (
                    <div className="module-tags">
                      {tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  )}
                  <Link className="text-link" href={href}>
                    See in detail <ArrowRight size={15} />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Highlight */}
      <section className="section home-project-section">
        <div className="container">
          <Reveal>
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-dot" />
                  On the workbench
                </span>
                <h2>Currently shaping these experiences.</h2>
              </div>
              <p>
                Two active product tracks with distinct audiences, challenges, and interaction
                patterns.
              </p>
            </div>
          </Reveal>
          <div className="project-grid">
            {projects
              .filter((project) => project.featured)
              .slice(0, 2)
              .map((project, index) => (
                <ProjectCard project={project} index={index} key={project.title} />
              ))}
          </div>
          <Link className="text-link all-projects-link" href="/projects">
            Browse all projects <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <div className="container">
        <CallToAction />
      </div>
    </main>
  );
}

// 2. ABOUT ROUTE
function About() {
  return (
    <main>
      <PageHero
        eyebrow="About me"
        title={
          <>
            Curious by nature.
            <br />
            Engineer by choice.
          </>
        }
        description="I’m an Information Technology student who connects solid engineering fundamentals with human-centered interaction design."
      />

      <section className="content-section">
        <div className="container content-grid">
          <Reveal>
            <article className="surface-card prose-card">
              <BrandWatermark />
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                My story
              </span>
              <h2 style={{ marginTop: 14 }}>Building with purpose</h2>
              <p>{profile.summary}</p>
              <p>
                I’m currently pursuing my B.E. in Information Technology at the International
                Institute of Information Technology, Pune (SPPU). Across classwork, independent
                builds, and hackathons, I love turning complex logic into clear, usable software.
              </p>
              <p>
                I value curiosity, steady iteration, and writing clean, understandable code. I’m
                now looking for an entry-level Software Engineer or Full Stack Developer role where
                I can build scalable, high-impact digital products with a talented team.
              </p>
            </article>
          </Reveal>

          <Reveal delay={1}>
            <article className="surface-card prose-card">
              <BrandWatermark />
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                At a glance
              </span>
              <div className="about-highlights">
                <div className="highlight">
                  <strong>9.33 / 10</strong>
                  <span>Current Academic CGPA</span>
                </div>
                <div className="highlight">
                  <strong>Full Stack</strong>
                  <span>From UI to APIs &amp; Data</span>
                </div>
                <div className="highlight">
                  <strong>AI Curious</strong>
                  <span>ML, Deep Learning &amp; LLMs</span>
                </div>
                <div className="highlight">
                  <strong>Pune, India</strong>
                  <span>Open to Relocation &amp; Remote</span>
                </div>
              </div>
              <div style={{ marginTop: 26 }}>
                <a
                  className="button button-primary"
                  href="/Abhay_Golande_Resume_AI_Engineer.docx"
                  download
                >
                  Download résumé <ArrowDownRight size={16} />
                </a>
              </div>
            </article>
          </Reveal>

          <Reveal>
            <article className="surface-card pad-card">
              <BrandWatermark />
              <h2>What I care about</h2>
              <div className="chip-list" style={{ marginTop: 16 }}>
                <span className="chip">Thoughtful user experiences</span>
                <span className="chip">Clear communication</span>
                <span className="chip">Component architecture</span>
                <span className="chip">Continuous learning</span>
                <span className="chip">High-end micro-interactions</span>
              </div>
            </article>
          </Reveal>

          <Reveal delay={1}>
            <article className="surface-card pad-card">
              <BrandWatermark />
              <h2>Currently exploring</h2>
              <p>
                Scroll-driven storytelling, fluid motion physics with GSAP, and design systems that
                scale seamlessly.
              </p>
              <div className="chip-list" style={{ marginTop: 16 }}>
                <span className="chip">GSAP 3</span>
                <span className="chip">Design systems</span>
                <span className="chip">Awwwards interaction design</span>
              </div>
            </article>
          </Reveal>

          <Reveal>
            <article className="surface-card pad-card">
              <BrandWatermark />
              <h2>Education</h2>
              <div className="education-list" style={{ marginTop: 16 }}>
                {education.map((item) => (
                  <div className="education-item" key={item.degree}>
                    <strong>{item.degree}</strong>
                    <span>{item.school}</span>
                    <span>{item.detail}</span>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal delay={1}>
            <article className="surface-card pad-card">
              <BrandWatermark />
              <h2>Certifications &amp; learning</h2>
              <ul style={{ margin: '16px 0 0', paddingLeft: 18 }}>
                {certifications.map((item) => (
                  <li key={item} style={{ margin: '8px 0', color: 'var(--slate-300)' }}>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </section>

      <div className="container">
        <CallToAction />
      </div>
    </main>
  );
}

// 3. STACK ROUTE
function Stack() {
  const icons = [Code2, Layers3, BriefcaseBusiness, Sparkles, Rocket, GraduationCap, Terminal];

  return (
    <main>
      <PageHero
        eyebrow="Technology stack"
        title="The right tools for the right problem."
        description="A practical, growing toolkit across modern web engineering, backend data systems, and machine learning."
      />

      <section className="content-section">
        <div className="container">
          <div className="skill-grid">
            {skillGroups.map((group, index) => {
              const Icon = icons[index % icons.length];
              return (
                <Reveal key={group.label} delay={(index % 3) + 1}>
                  <article className="surface-card skill-card">
                    <BrandWatermark />
                    <h3>
                      <Icon size={20} />
                      {group.label}
                    </h3>
                    <div className="chip-list">
                      {group.items.map((skill) => (
                        <span className="chip" key={skill}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal>
            <section className="surface-card pad-card" style={{ marginTop: 24 }}>
              <BrandWatermark />
              <h2>How I approach a new tool</h2>
              <p style={{ marginTop: 12 }}>
                I start with fundamental principles, construct a minimal reproducible example, and
                then integrate it into a real-world scenario under genuine constraints. My core
                strengths are React, JavaScript, modern CSS/motion, Python, and scalable full-stack
                workflows.
              </p>
            </section>
          </Reveal>
        </div>
      </section>

      <div className="container">
        <CallToAction />
      </div>
    </main>
  );
}

// 4. EXPERIENCE ROUTE
function Experience() {
  return (
    <main>
      <PageHero
        eyebrow="Experience & learning"
        title="Engineering live products at Landmark Techedge."
        description="My current internship brings together product thinking, responsive frontend architecture, and interactive web motion across hospital management and industrial platforms."
      />

      <section className="content-section">
        <div className="container content-grid">
          <div>
            <Reveal>
              <span className="eyebrow" style={{ marginBottom: 20 }}>
                <span className="eyebrow-dot" />
                Experience timeline
              </span>
            </Reveal>
            <div className="timeline-wrap timeline">
              <Reveal>
                <LandmarkFeature timeline />
              </Reveal>

              <Reveal>
                <article className="surface-card timeline-card">
                  <BrandWatermark />
                  <div className="timeline-head">
                    <div>
                      <h3>Smart India Hackathon</h3>
                      <span className="timeline-company">
                        Team Project · Internship Application Platform
                      </span>
                    </div>
                    <span className="date-pill">24-hour sprint</span>
                  </div>
                  <ul>
                    <li>
                      Collaborated on a MERN-based internship platform with AI-assisted resume
                      analysis and job matching.
                    </li>
                    <li>
                      Engineered JWT authentication and backend pipelines, testing against 100+
                      simulated user profiles.
                    </li>
                    <li>
                      Successfully presented and shipped a working prototype within the 24-hour sprint.
                    </li>
                  </ul>
                </article>
              </Reveal>

              <Reveal delay={1}>
                <article className="surface-card timeline-card">
                  <BrandWatermark />
                  <div className="timeline-head">
                    <div>
                      <h3>Independent Engineering Projects</h3>
                      <span className="timeline-company">Full-Stack · AI · Frontend</span>
                    </div>
                    <span className="date-pill">Ongoing</span>
                  </div>
                  <ul>
                    <li>
                      Engineered a full-stack accommodation portal with MVC architecture, session auth,
                      and RESTful APIs.
                    </li>
                    <li>
                      Researched and trained convolutional neural network models for medical image
                      classification.
                    </li>
                  </ul>
                </article>
              </Reveal>

              <Reveal delay={2}>
                <article className="surface-card timeline-card">
                  <BrandWatermark />
                  <div className="timeline-head">
                    <div>
                      <h3>Continuous DSA Practice</h3>
                      <span className="timeline-company">Problem Solving · Fundamentals</span>
                    </div>
                    <span className="date-pill">Active</span>
                  </div>
                  <ul>
                    <li>
                      Sharpening data structures and algorithms through regular practice on LeetCode
                      and GeeksforGeeks.
                    </li>
                    <li>
                      Solidifying fundamentals in OOP, operating systems, and computer networks.
                    </li>
                  </ul>
                </article>
              </Reveal>
            </div>
          </div>

          <div>
            <Reveal>
              <article className="surface-card pad-card">
                <BrandWatermark />
                <h2>
                  <GraduationCap
                    size={20}
                    style={{ verticalAlign: 'middle', marginRight: 8, color: 'var(--cyan-primary)' }}
                  />
                  Education
                </h2>
                <div className="education-list" style={{ marginTop: 16 }}>
                  {education.map((item) => (
                    <div className="education-item" key={item.degree}>
                      <strong>{item.degree}</strong>
                      <span>{item.school}</span>
                      <span>{item.detail}</span>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>

            <Reveal delay={1}>
              <article className="surface-card pad-card" style={{ marginTop: 20 }}>
                <BrandWatermark />
                <h2>
                  <Award
                    size={20}
                    style={{ verticalAlign: 'middle', marginRight: 8, color: 'var(--cyan-primary)' }}
                  />
                  Highlights
                </h2>
                <ul style={{ margin: '16px 0 0', paddingLeft: 18 }}>
                  {achievements.map((item) => (
                    <li key={item} style={{ margin: '8px 0', color: 'var(--slate-300)' }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="container">
        <CallToAction />
      </div>
    </main>
  );
}

// 5. PROJECTS ROUTE
function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const categories = ['All', 'Full Stack', 'Frontend', 'AI & ML'];

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <main>
      <PageHero
        eyebrow="Selected work"
        title="Digital products with interaction at the center."
        description="Featured commercial builds at Landmark Techedge alongside independent full-stack, AI, and frontend projects."
      />

      <section className="content-section">
        <div className="container">
          {/* Interactive Category Filter Pills */}
          <div className="project-filter-bar" role="tablist" aria-label="Project categories">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}{' '}
                <span className="filter-count">
                  {cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length}
                </span>
              </button>
            ))}
          </div>

          <div className="project-grid">
            {filteredProjects.map((project, index) => (
              <ProjectCard project={project} index={index} key={project.title} />
            ))}
          </div>

          <div className="github-callout">
            <Code2 size={20} />
            <span>More experiments, code samples, and open-source explorations</span>
            <a href={profile.github} target="_blank" rel="noreferrer">
              Visit GitHub profile <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>

      <div className="container">
        <CallToAction />
      </div>
    </main>
  );
}

// 6. CONTACT ROUTE
function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = () => {
    try {
      navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {}
  };

  const submitForm = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.get('name')}`);
    const body = encodeURIComponent(
      `Hi Abhay,\n\n${form.get('message')}\n\nFrom: ${form.get('name')} (${form.get('email')})`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Let’s build something meaningful."
        description="I’m actively exploring entry-level Software Engineer and Full Stack Developer opportunities and would love to connect about a role, collaboration, or idea."
      />

      <section className="content-section">
        <div className="container contact-layout">
          <Reveal>
            <article className="surface-card contact-card">
              <BrandWatermark />
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Reach out
              </span>
              <h2 style={{ marginTop: 14 }}>I’m just a message away.</h2>
              <p>Have an open role or a project in mind? Send a note and I’ll get back to you.</p>

              <div className="contact-options">
                <div
                  className="contact-option interactive-contact"
                  onClick={copyEmail}
                  role="button"
                  tabIndex={0}
                  title="Click to copy email"
                >
                  <span className="icon-box">
                    <Mail size={18} />
                  </span>
                  <span>
                    <small>Email · Click to copy</small>
                    <strong>{profile.email}</strong>
                  </span>
                  <span className="copy-badge">
                    {copiedEmail ? <CheckCircle2 size={16} color="#10b981" /> : <ExternalLink size={14} />}
                  </span>
                </div>

                <a className="contact-option" href={`tel:${profile.phone}`}>
                  <span className="icon-box">
                    <Rocket size={18} />
                  </span>
                  <span>
                    <small>Direct Phone</small>
                    <strong>{profile.phone}</strong>
                  </span>
                </a>

                <a
                  className="contact-option"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="icon-box">
                    <BriefcaseBusiness size={18} />
                  </span>
                  <span>
                    <small>LinkedIn</small>
                    <strong>Connect on LinkedIn</strong>
                  </span>
                  <ExternalLink size={14} style={{ marginLeft: 'auto', color: 'var(--cyan-primary)' }} />
                </a>

                <div className="contact-option">
                  <span className="icon-box">
                    <MapPin size={18} />
                  </span>
                  <span>
                    <small>Location</small>
                    <strong>{profile.location}</strong>
                  </span>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={1}>
            <article className="surface-card contact-card">
              <BrandWatermark />
              <h2>Send a message</h2>
              <form className="contact-form" onSubmit={submitForm}>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="name">Your name</label>
                    <input id="name" name="name" autoComplete="name" required placeholder="Jane Smith" />
                  </div>
                  <div className="field">
                    <label htmlFor="email">Email address</label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      placeholder="jane@example.com"
                    />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="message">What’s on your mind?</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    placeholder="Tell me a little about the opportunity or idea..."
                  />
                </div>
                <button className="button button-primary" type="submit">
                  Open email draft <Send size={15} />
                </button>
                <p className="form-note">
                  This prepares an email draft in your default email client ready to send.
                </p>
              </form>
            </article>
          </Reveal>
        </div>
      </section>

      <div className="container">
        <CallToAction />
      </div>
    </main>
  );
}

// MAIN APP SHELL
function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('ag-theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return 'light'; // Default is white (light)
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#070B13' : '#ffffff');
    try {
      localStorage.setItem('ag-theme', theme);
    } catch {
      // storage unavailable
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const [currentPath, setCurrentPath] = useState(() => {
    const path = window.location.pathname;
    return path.endsWith('/') && path.length > 1 ? path.slice(0, -1) : path || '/';
  });

  // Track popstate for browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      setCurrentPath(path.endsWith('/') && path.length > 1 ? path.slice(0, -1) : path || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const page = pageInfo[currentPath] ? currentPath : '/';

  // Synchronize document title and scroll on page change
  useEffect(() => {
    document.title = pageInfo[page][1];
    if (window.location.hash) {
      document.querySelector(window.location.hash)?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [page]);

  // Ambient mouse spotlight tracker for desktop (fine pointer devices only)
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return undefined;
    const handleMouseMove = (e) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const content = {
    '/': <Home />,
    '/about': <About />,
    '/stack': <Stack />,
    '/experience': <Experience />,
    '/projects': <Projects />,
    '/contact': <Contact />,
  }[page];

  return (
    <div className="site-shell">
      <div className="mouse-spotlight" aria-hidden="true" />
      <Header active={page} theme={theme} onToggleTheme={toggleTheme} />
      {content}
      <Footer />
    </div>
  );
}

export default App;
