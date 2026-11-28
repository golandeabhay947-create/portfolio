import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Code,
  Copy,
  ExternalLink,
  FileDown,
  GraduationCap,
  Home as HomeIcon,
  Layers,
  Mail,
  MapPin,
  Menu,
  Phone,
  Rocket,
  Send,
  Sparkles,
  Terminal,
  User as UserIcon,
  X,
} from 'lucide-react';
import {
  achievements,
  certifications,
  education,
  profile,
  projects,
  skillGroups,
} from './portfolioData';
import './styles.css';

function GitHubIcon({ size = 18, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon({ size = 18, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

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
  '/about': ['About', 'About — Abhay Golande'],
  '/stack': ['Stack', 'Technology Stack — Abhay Golande'],
  '/experience': ['Experience', 'Experience & Timeline — Abhay Golande'],
  '/projects': ['Projects', 'Selected Work & Projects — Abhay Golande'],
  '/contact': ['Contact', 'Contact — Abhay Golande'],
};

// Client-side router navigation
function navigate(href) {
  if (href.startsWith('/')) {
    const url = new URL(href, window.location.origin);
    if (url.pathname !== window.location.pathname) {
      window.history.pushState({}, '', url.pathname + url.hash);
      window.dispatchEvent(new PopStateEvent('popstate'));
      if (url.hash) {
        setTimeout(() => {
          document.querySelector(url.hash)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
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

// Router Link component
function Link({ href, children, className = '', onClick, ...props }) {
  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (
      props.target === '_blank' ||
      href.startsWith('http') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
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

// 15 Multilingual Greetings for Animated Intro Splash Screen
const GREETINGS = [
  { lang: 'English', text: 'Hello' },
  { lang: 'Hindi', text: 'नमस्ते' },
  { lang: 'Marathi', text: 'नमस्कार' },
  { lang: 'Spanish', text: '¡Hola!' },
  { lang: 'French', text: 'Bonjour' },
  { lang: 'Japanese', text: 'こんにちは' },
  { lang: 'German', text: 'Hallo' },
  { lang: 'Arabic', text: 'مرحباً' },
  { lang: 'Bengali', text: 'নমস্কার' },
  { lang: 'Russian', text: 'Привет' },
  { lang: 'Chinese', text: '你好' },
  { lang: 'Italian', text: 'Ciao' },
  { lang: 'Tamil', text: 'வணக்கம்' },
  { lang: 'Portuguese', text: 'Olá' },
  { lang: 'Korean', text: '안녕하세요' },
];

function SplashScreen({ onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // Check prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete();
      return undefined;
    }

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev < GREETINGS.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            setIsFading(true);
            setTimeout(() => {
              onComplete();
            }, 650);
          }, 300);
          return prev;
        }
      });
    }, 220);

    return () => clearInterval(interval);
  }, [onComplete]);

  const handleSkip = () => {
    setIsFading(true);
    setTimeout(() => {
      onComplete();
    }, 250);
  };

  return (
    <div className={`splash-overlay ${isFading ? 'fade-out' : ''}`} role="dialog" aria-modal="true" aria-label="Welcome Introduction">
      <div className="splash-ambient-glow" />

      <div className="splash-content">
        <div className="splash-eyebrow">
          <span className="brand-dot" />
          <span>PORTFOLIO INTRO</span>
        </div>

        <h1 className="splash-name">ABHAY GOLANDE</h1>

        <div className="splash-greeting-capsule">
          <span className="splash-greeting-text" key={currentIndex}>
            {GREETINGS[currentIndex].text}
          </span>
          <span className="splash-greeting-lang">
            {GREETINGS[currentIndex].lang}
          </span>
        </div>

        <div className="splash-progress-track">
          <div
            className="splash-progress-bar"
            style={{ width: `${((currentIndex + 1) / GREETINGS.length) * 100}%` }}
          />
        </div>
      </div>

      <button className="splash-skip-btn" onClick={handleSkip} type="button" aria-label="Skip Introduction">
        Skip intro <ArrowRight size={13} />
      </button>
    </div>
  );
}

// Intersection Observer Reveal (strictly respects prefers-reduced-motion)
function Reveal({ children, className = '' }) {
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
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`fade-in-up ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

// Real-time IST clock in Pune, India
function PuneClock() {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }).format(now);
      setTimeStr(`${formatted} IST`);
    };

    updateTime();
    const timer = setInterval(updateTime, 30000);
    return () => clearInterval(timer);
  }, []);

  return <span>{timeStr || 'Pune, India'}</span>;
}

// VisionOS Floating Left Quick-Nav Dock
function VisionQuickDock({ active }) {
  return (
    <nav className="vision-quick-dock" aria-label="Spatial Quick Dock">
      <Link href="/" className={active === '/' ? 'active' : ''} aria-label="Home">
        <HomeIcon size={19} />
        <span className="dock-tooltip">Home</span>
      </Link>
      <Link href="/about" className={active === '/about' ? 'active' : ''} aria-label="About">
        <UserIcon size={19} />
        <span className="dock-tooltip">About</span>
      </Link>
      <Link href="/stack" className={active === '/stack' ? 'active' : ''} aria-label="Stack">
        <Layers size={19} />
        <span className="dock-tooltip">Stack</span>
      </Link>
      <Link href="/experience" className={active === '/experience' ? 'active' : ''} aria-label="Experience">
        <Briefcase size={19} />
        <span className="dock-tooltip">Experience</span>
      </Link>
      <Link href="/projects" className={active === '/projects' ? 'active' : ''} aria-label="Projects">
        <Code size={19} />
        <span className="dock-tooltip">Projects</span>
      </Link>
      <Link href="/contact" className={active === '/contact' ? 'active' : ''} aria-label="Contact">
        <Mail size={19} />
        <span className="dock-tooltip">Contact</span>
      </Link>
    </nav>
  );
}

// Global VisionOS Glass Header
function Header({ active }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-header-wrapper">
      <header className="site-header">
        <div className="header-inner">
          <Link className="header-brand" href="/" aria-label="Abhay Golande Portfolio Home">
            <span className="brand-dot" aria-hidden="true" />
            <span className="brand-title">Abhay Golande</span>
            <span className="brand-role">· Full Stack / IT Engineering</span>
          </Link>

          <nav className="desktop-nav" aria-label="Main Navigation">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={active === item.href ? 'active' : ''}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-right">
            <div className="status-pill" title="Live Local Time in Pune, India">
              <span className="pulse-indicator" />
              <span>Pune, IN · <PuneClock /></span>
            </div>

            <Link className="btn-secondary" href="/contact">
              Let’s talk <ArrowRight size={14} />
            </Link>

            <button
              className="mobile-nav-toggle"
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close Navigation' : 'Open Navigation'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-drawer" role="dialog" aria-modal="true">
            <div className="mobile-drawer-header">
              <Link className="header-brand" href="/" onClick={closeMenu}>
                <span className="brand-dot" />
                <span className="brand-title">Abhay Golande</span>
              </Link>
              <button
                className="mobile-nav-toggle"
                type="button"
                onClick={closeMenu}
                aria-label="Close Navigation"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mobile-drawer-links">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={active === item.href ? 'active' : ''}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="status-pill" style={{ display: 'inline-flex', width: 'fit-content' }}>
                <span className="pulse-indicator" />
                <span>Pune, IN · <PuneClock /></span>
              </div>
              <Link className="btn-primary" href="/contact" onClick={closeMenu}>
                Contact Me <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}

// Global Dennis Snellenberg Footer
function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-statement">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <span className="brand-dot" />
              <span style={{ fontSize: 18, fontWeight: 450, color: 'var(--color-secondary)' }}>
                Abhay Golande
              </span>
            </div>
            <p className="text-body-md text-muted">
              IT Engineering student and Full Stack Developer focused on polished, responsive web
              experiences, robust architecture, and modern full-stack development. Currently
              interning at Landmark Techedge.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer Navigation">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="footer-bottom">
          <div>
            © {new Date().getFullYear()} Abhay Golande · Pune, Maharashtra, India ·{' '}
            <span style={{ color: '#9ca3af' }}>Local Time: <PuneClock /></span>
          </div>

          <div className="footer-socials">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
            >
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Send Email">
              Email
            </a>
            <a
              href="/Abhay_Golande_Resume_AI_Engineer.docx"
              download
              aria-label="Download Resume"
            >
              Résumé
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Reusable Editorial Page Hero
function PageHero({ eyebrow, title, description }) {
  return (
    <section className="section" style={{ paddingBottom: 'var(--space-md)' }}>
      <div className="container">
        <Reveal>
          <div style={{ maxWidth: 840 }}>
            {eyebrow && (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  color: 'var(--color-primary)',
                  fontSize: 14,
                  fontWeight: 450,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  marginBottom: 16,
                }}
              >
                <span>//</span> {eyebrow}
              </div>
            )}
            <h1 className="text-headline-lg" style={{ color: 'var(--color-secondary)', marginBottom: 20 }}>
              {title}
            </h1>
            {description && (
              <p className="text-body-lg text-muted" style={{ maxWidth: 680 }}>
                {description}
              </p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Global Call to Action Strip
function CallToAction() {
  return (
    <Reveal>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div
            className="editorial-card"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 24,
              padding: 'clamp(32px, 5vw, 64px)',
            }}
          >
            <div style={{ maxWidth: 580 }}>
              <div
                style={{
                  color: 'var(--color-primary)',
                  fontSize: 13,
                  fontWeight: 450,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  marginBottom: 8,
                }}
              >
                Let’s Collaborate
              </div>
              <h2 className="text-headline-md" style={{ color: 'var(--color-secondary)', marginBottom: 12 }}>
                Have an interesting problem to solve?
              </h2>
              <p className="text-body-md text-muted">
                Open to entry-level software engineering roles, internships, and high-impact web
                engineering collaborations.
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <Link className="btn-primary" href="/contact">
                Start a conversation <ArrowRight size={15} />
              </Link>
              <a
                className="btn-secondary"
                href="/Abhay_Golande_Resume_AI_Engineer.docx"
                download
              >
                Download Résumé <FileDown size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

// ==========================================================================
// 1. HOME VIEW (/)
// ==========================================================================
function Home() {
  return (
    <main>
      {/* VisionOS Spatial Stage Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-glass-window">
            <div className="window-controls-bar">
              <div className="window-dots">
                <span className="window-dot dot-red" />
                <span className="window-dot dot-yellow" />
                <span className="window-dot dot-green" />
              </div>
              <div className="status-pill" style={{ padding: '4px 14px', fontSize: 12 }}>
                <span>spatial://abhay-golande.dev</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="text-caption text-muted">visionOS Spatial UI</span>
              </div>
            </div>

            <div className="hero-grid">
              <Reveal>
                <div>
                  <div className="hero-meta-kicker">
                    <span className="brand-dot" />
                    <span>Full Stack Developer · IT Engineering Student</span>
                  </div>

                  <h1 className="hero-title text-headline-xl">
                    Designing the <span className="accent-word">web in motion.</span>
                  </h1>

                  <p className="hero-summary">
                    I’m Abhay Golande, an IT Engineering student and Full Stack Developer currently
                    interning at Landmark Techedge. I build scalable full-stack applications, intuitive
                    interfaces, and memorable interactive web experiences.
                  </p>

                  <div className="hero-cta-group">
                    <Link className="btn-primary" href="/projects">
                      View Selected Work <ArrowRight size={15} />
                    </Link>
                    <Link className="btn-secondary" href="/contact">
                      Get in touch <Send size={14} />
                    </Link>
                    <a
                      className="btn-link"
                      href="/Abhay_Golande_Resume_AI_Engineer.docx"
                      download
                      style={{ marginLeft: 8 }}
                    >
                      Download CV <ArrowDownRight size={14} />
                    </a>
                  </div>

                  <div className="hero-location-bar">
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <MapPin size={14} style={{ color: 'var(--color-primary)' }} />
                      Pune, Maharashtra, India
                    </span>
                    <span>·</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Briefcase size={14} style={{ color: 'var(--color-primary)' }} />
                      Landmark Techedge Intern
                    </span>
                  </div>
                </div>
              </Reveal>

              {/* Architectural Portrait Frame */}
              <Reveal>
                <div className="hero-visual-col">
                  <div className="hero-portrait-frame">
                    <img
                      className="hero-portrait-img"
                      src="/assets/hero.png"
                      alt="Abhay Golande Development Workspace"
                      loading="eager"
                    />
                    <div className="hero-portrait-caption">
                      <span>Abhay Golande</span>
                      <span style={{ color: 'var(--color-primary)' }}>IIIT Pune · 2027</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Landmark Techedge Featured Experience Banner */}
      <section className="section" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <div className="container">
          <Reveal>
            <div className="landmark-banner">
              <div className="landmark-header-row">
                <div>
                  <span className="landmark-tag">
                    <Briefcase size={14} /> Featured Commercial Experience
                  </span>
                  <h2 className="text-headline-md" style={{ color: 'var(--color-secondary)', marginTop: 8 }}>
                    Landmark Techedge · Web &amp; UI/UX Development
                  </h2>
                  <p className="text-body-sm text-muted" style={{ marginTop: 4 }}>
                    October 2026 – Present · Product Design, Web UI &amp; Full Stack Architecture
                  </p>
                </div>
                <div className="status-pill">
                  <span className="pulse-indicator" />
                  <span>Currently active internship</span>
                </div>
              </div>

              <div className="landmark-projects-grid">
                <div className="landmark-item">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                      <span className="text-label-sm" style={{ color: 'var(--color-primary)' }}>
                        Track 01
                      </span>
                      <span className="text-caption text-muted">Healthcare</span>
                    </div>
                    <h4>TRIO HMS — Hospital Management System</h4>
                    <p>
                      Designing UI/UX and developing responsive web interfaces for hospital operations,
                      patient data telemetry, and bed-tracking components with Landmark Techedge.
                    </p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <a
                      className="btn-link"
                      href="https://trio-hns.vercel.app/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      View Live Reference <ExternalLink size={13} />
                    </a>
                    <Link className="text-caption text-muted" href="/projects#trio-hms">
                      Explore breakdown →
                    </Link>
                  </div>
                </div>

                <div className="landmark-item">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                      <span className="text-label-sm" style={{ color: 'var(--color-primary)' }}>
                        Track 02
                      </span>
                      <span className="text-caption text-muted">Industrial Trading</span>
                    </div>
                    <h4>JBT Trader — Dynamic Trading Portal</h4>
                    <p>
                      Designing and engineering an animated customer experience with smooth scroll
                      storytelling, dynamic viscosity calculators, and modern B2B interactions.
                    </p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span className="text-caption text-muted" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <Sparkles size={12} color="var(--color-primary)" /> In Active Production
                    </span>
                    <Link className="text-caption text-muted" href="/projects#jbt-trader">
                      Explore breakdown →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Metrics Row */}
      <section className="section" style={{ paddingTop: 'var(--space-sm)', paddingBottom: 'var(--space-md)' }}>
        <div className="container">
          <div className="metrics-grid">
            {[
              { number: '9.33', label: 'B.E. CGPA (SPPU)', sub: 'Academic Top Rank' },
              { number: '7+', label: 'Projects Shipped', sub: 'Full Stack & AI' },
              { number: '24 hr', label: 'SIH Hackathon Sprint', sub: 'National Finalist' },
              { number: '2027', label: 'Expected Graduation', sub: 'IIIT Pune (SPPU)' },
            ].map((metric, i) => (
              <Reveal key={metric.label}>
                <div className="metric-box">
                  <div className="metric-number">{metric.number}</div>
                  <div style={{ fontWeight: 450, color: 'var(--color-secondary)', fontSize: 15, marginBottom: 4 }}>
                    {metric.label}
                  </div>
                  <div className="metric-label">{metric.sub}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Dennis Snellenberg Editorial Row List */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 36 }}>
              <div>
                <span style={{ color: 'var(--color-primary)', fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  // Selected Work
                </span>
                <h2 className="text-headline-md" style={{ color: 'var(--color-secondary)', marginTop: 8 }}>
                  Recent Work &amp; Case Studies
                </h2>
              </div>
              <Link className="btn-secondary" href="/projects">
                All Projects ({projects.length}) <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>

          <div className="projects-editorial-list">
            {projects.slice(0, 5).map((project) => (
              <Reveal key={project.id}>
                <Link
                  className="project-row"
                  href={project.href || `/projects#${project.id}`}
                  target={project.href ? '_blank' : '_self'}
                  rel={project.href ? 'noreferrer' : undefined}
                >
                  <div className="project-row-title">{project.title}</div>
                  <div className="project-row-category">{project.category} · {project.type}</div>
                  <div className="project-row-stack">{project.stack}</div>
                  <div className="project-row-arrow">
                    <ArrowUpRight size={22} />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div style={{ marginTop: 28, textAlign: 'center' }}>
            <Link className="btn-link" href="/projects">
              Explore all 7 projects with technical breakdowns <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Brief Narrative Teaser */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="about-split">
              <div>
                <span style={{ color: 'var(--color-primary)', fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  // Engineering Perspective
                </span>
                <h2 className="text-headline-md" style={{ color: 'var(--color-secondary)', marginTop: 12, marginBottom: 20 }}>
                  Connecting solid software fundamentals with thoughtful interaction design.
                </h2>
                <div className="about-story-text">
                  <p>
                    I study Information Technology at the International Institute of Information
                    Technology, Pune (SPPU), holding a 9.33 CGPA. My focus spans from clean React
                    architectures and fluid motion to resilient RESTful APIs, Node.js backend systems,
                    and machine learning pipelines.
                  </p>
                  <p>
                    Whether engineering telemetry dashboards for TRIO HMS or crafting dynamic scroll
                    narratives for JBT Trader, I prioritize readable code, predictable state, and
                    purposeful user feedback.
                  </p>
                </div>
                <div style={{ marginTop: 28 }}>
                  <Link className="btn-secondary" href="/about">
                    Read more about my background <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              <div className="about-highlight-box">
                <h3 className="text-label-lg" style={{ color: 'var(--color-secondary)' }}>
                  Core Competencies
                </h3>
                <div className="stack-chips-wrap">
                  {['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'Java', 'GSAP', 'RESTful APIs', 'JWT Auth', 'Docker', 'AWS'].map((tag) => (
                    <span className="editorial-chip" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <hr className="editorial-divider" />

                <div>
                  <h4 className="text-body-sm" style={{ color: 'var(--color-secondary)', marginBottom: 8 }}>
                    Current Education
                  </h4>
                  <div className="education-degree">B.E. Information Technology</div>
                  <div className="education-school">IIIT Pune (SPPU) · CGPA 9.33 / 10</div>
                  <div className="education-meta">Expected Graduation: May 2027</div>
                </div>

                <div>
                  <a
                    className="btn-primary"
                    href="/Abhay_Golande_Resume_AI_Engineer.docx"
                    download
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    Download Official Résumé <FileDown size={15} />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CallToAction />
    </main>
  );
}

// ==========================================================================
// 2. ABOUT VIEW (/about)
// ==========================================================================
function About() {
  return (
    <main>
      <PageHero
        eyebrow="About Me"
        title={
          <>
            Curious by nature.
            <br />
            Engineer by choice.
          </>
        }
        description="I connect solid engineering fundamentals with human-centered interaction design, building scalable web systems from the data layer up."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="about-split">
            <Reveal>
              <div>
                <h2 className="text-headline-md" style={{ color: 'var(--color-secondary)', marginBottom: 20 }}>
                  Building with purpose.
                </h2>
                <div className="about-story-text">
                  <p>{profile.summary}</p>
                  <p>
                    I am currently in my Bachelor of Engineering in Information Technology at the
                    International Institute of Information Technology, Pune (SPPU), maintaining an
                    academic CGPA of 9.33/10. My journey began with an innate curiosity about how
                    browsers render complex interfaces and how servers process concurrent requests.
                  </p>
                  <p>
                    At Landmark Techedge, I work directly on product tracks like TRIO HMS (Hospital
                    Management System) and JBT Trader (Industrial grease trading platform). This
                    experience has reinforced my appreciation for performance budgets, accessible
                    typography, responsive design tokens, and modular codebase structure.
                  </p>
                  <p>
                    I value curiosity, steady iteration, and writing clean, understandable code. I am
                    currently seeking an entry-level Software Engineer or Full Stack Developer role
                    where I can build scalable, high-impact digital products with an ambitious team.
                  </p>
                </div>

                <div style={{ marginTop: 36 }}>
                  <h3 className="text-label-lg" style={{ color: 'var(--color-secondary)', marginBottom: 16 }}>
                    What I care about:
                  </h3>
                  <div className="stack-chips-wrap">
                    <span className="editorial-chip">Thoughtful user experiences</span>
                    <span className="editorial-chip">Clear communication &amp; documentation</span>
                    <span className="editorial-chip">Component architecture</span>
                    <span className="editorial-chip">Continuous learning &amp; DSA</span>
                    <span className="editorial-chip">High-end micro-interactions</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <div>
              <Reveal>
                <div className="about-highlight-box">
                  <h3 className="text-label-lg" style={{ color: 'var(--color-secondary)' }}>
                    At a Glance
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div>
                      <div className="text-caption text-muted">ACADEMIC CGPA</div>
                      <div style={{ fontSize: 24, fontWeight: 450, color: 'var(--color-secondary)' }}>
                        9.33 / 10
                      </div>
                    </div>
                    <div>
                      <div className="text-caption text-muted">LOCATION</div>
                      <div style={{ fontSize: 15, fontWeight: 450, color: 'var(--color-secondary)' }}>
                        Pune, India
                      </div>
                    </div>
                    <div>
                      <div className="text-caption text-muted">GRADUATION</div>
                      <div style={{ fontSize: 15, fontWeight: 450, color: 'var(--color-secondary)' }}>
                        May 2027
                      </div>
                    </div>
                    <div>
                      <div className="text-caption text-muted">AVAILABILITY</div>
                      <div style={{ fontSize: 15, fontWeight: 450, color: '#10b981' }}>
                        Open to Roles
                      </div>
                    </div>
                  </div>

                  <a
                    className="btn-primary"
                    href="/Abhay_Golande_Resume_AI_Engineer.docx"
                    download
                    style={{ justifyContent: 'center' }}
                  >
                    Download Résumé <FileDown size={15} />
                  </a>

                  <hr className="editorial-divider" />

                  <h3 className="text-label-lg" style={{ color: 'var(--color-secondary)' }}>
                    Education
                  </h3>
                  <div>
                    {education.map((item) => (
                      <div className="education-item" key={item.degree}>
                        <div className="education-degree">{item.degree}</div>
                        <div className="education-school">{item.school}</div>
                        <div className="education-meta">{item.detail}</div>
                      </div>
                    ))}
                  </div>

                  <hr className="editorial-divider" />

                  <h3 className="text-label-lg" style={{ color: 'var(--color-secondary)' }}>
                    Certifications &amp; Learning
                  </h3>
                  <ul style={{ paddingLeft: 18, color: '#d1d5db', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {certifications.map((cert) => (
                      <li key={cert} className="text-body-sm">
                        {cert}
                      </li>
                    ))}
                  </ul>

                  <hr className="editorial-divider" />

                  <h3 className="text-label-lg" style={{ color: 'var(--color-secondary)' }}>
                    Key Achievements
                  </h3>
                  <ul style={{ paddingLeft: 18, color: '#d1d5db', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {achievements.map((ach) => (
                      <li key={ach} className="text-body-sm">
                        {ach}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CallToAction />
    </main>
  );
}

// ==========================================================================
// 3. STACK VIEW (/stack)
// ==========================================================================
function Stack() {
  const icons = [Code, Layers, Briefcase, Sparkles, Rocket, Terminal, GraduationCap];

  return (
    <main>
      <PageHero
        eyebrow="Technology Stack"
        title="The right tools for the right problem."
        description="A practical, battle-tested toolkit across frontend architectures, backend APIs, distributed data systems, and machine learning."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="stack-groups-grid">
            {skillGroups.map((group, index) => {
              const Icon = icons[index % icons.length];
              return (
                <Reveal key={group.label}>
                  <div className="stack-card">
                    <h3>
                      <Icon size={18} style={{ color: 'var(--color-primary)' }} />
                      {group.label}
                    </h3>
                    <div className="stack-chips-wrap">
                      {group.items.map((skill) => (
                        <span className="editorial-chip" key={skill}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal>
            <div className="editorial-card" style={{ marginTop: 32, padding: 32 }}>
              <h3 className="text-label-lg" style={{ color: 'var(--color-secondary)', marginBottom: 12 }}>
                How I approach a new tool
              </h3>
              <p className="text-body-md text-muted" style={{ maxWidth: 840 }}>
                I evaluate technologies based on first principles: data predictability, DX,
                browser performance, and maintainability. When learning new frameworks or libraries,
                I build minimal reproducible examples before integrating them into production-ready
                code under real operational constraints.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CallToAction />
    </main>
  );
}

// ==========================================================================
// 4. EXPERIENCE VIEW (/experience)
// ==========================================================================
function Experience() {
  return (
    <main>
      <PageHero
        eyebrow="Experience &amp; Timeline"
        title="Engineering live products at Landmark Techedge."
        description="My current internship brings together product thinking, responsive frontend architecture, and interactive web motion across hospital management and industrial platforms."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="about-split">
            <div>
              {/* Landmark Techedge Detailed Breakdown */}
              <Reveal>
                <div className="editorial-card" style={{ marginBottom: 28, padding: 32 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
                    <div>
                      <span className="landmark-tag">
                        <Briefcase size={14} /> Active Internship
                      </span>
                      <h3 className="text-headline-md" style={{ color: 'var(--color-secondary)', marginTop: 6 }}>
                        Landmark Techedge
                      </h3>
                      <div className="text-body-sm text-muted">
                        Web &amp; UI/UX Development Intern · October 2026 – Present · Pune, India
                      </div>
                    </div>
                    <div className="status-pill">
                      <span className="pulse-indicator" />
                      <span>Current Position</span>
                    </div>
                  </div>

                  <p className="text-body-md text-muted" style={{ marginBottom: 20 }}>
                    Working directly on enterprise web platforms, bridging design systems with
                    modular frontend components and contributing to selected backend endpoints.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    <div style={{ border: '1px solid var(--color-neutral)', borderRadius: 'var(--rounded-sm)', padding: 18, backgroundColor: '#18191c' }}>
                      <div style={{ fontWeight: 450, color: 'var(--color-secondary)', marginBottom: 4 }}>
                        1. TRIO HMS — Hospital Management System
                      </div>
                      <p className="text-body-sm text-muted" style={{ marginBottom: 12 }}>
                        A comprehensive hospital management portal designed to streamline workflows
                        between administration, doctors, and bed telemetry.
                      </p>
                      <ul style={{ paddingLeft: 18, color: '#d1d5db', display: 'flex', flexDirection: 'column', gap: 6, fontSize: 14 }}>
                        <li>Designing UI/UX and developing responsive web interfaces for hospital operations.</li>
                        <li>Refining frontend telemetry components for usability, bed tracking, and patient records.</li>
                        <li>Contributing to selected backend development tasks with the engineering team.</li>
                      </ul>
                      <div style={{ marginTop: 12 }}>
                        <a
                          className="btn-link"
                          href="https://trio-hns.vercel.app/"
                          target="_blank"
                          rel="noreferrer"
                        >
                          View Live Product Reference <ExternalLink size={13} />
                        </a>
                      </div>
                    </div>

                    <div style={{ border: '1px solid var(--color-neutral)', borderRadius: 'var(--rounded-sm)', padding: 18, backgroundColor: '#18191c' }}>
                      <div style={{ fontWeight: 450, color: 'var(--color-secondary)', marginBottom: 4 }}>
                        2. JBT Trader — Industrial Grease &amp; Trading Platform
                      </div>
                      <p className="text-body-sm text-muted" style={{ marginBottom: 12 }}>
                        An animated digital experience for an industrial lubricant manufacturer and trader,
                        focusing on brand differentiation and interactive customer utilities.
                      </p>
                      <ul style={{ paddingLeft: 18, color: '#d1d5db', display: 'flex', flexDirection: 'column', gap: 6, fontSize: 14 }}>
                        <li>Designing and developing a fully animated, highly interactive customer portal.</li>
                        <li>Implementing smooth scroll effects, interface animations, and custom transitions.</li>
                        <li>Building dynamic viscosity calculators and digital brand assets.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Smart India Hackathon Milestone */}
              <Reveal>
                <div className="editorial-card" style={{ marginBottom: 28, padding: 32 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                    <div>
                      <span style={{ color: 'var(--color-primary)', fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Competitive Sprint
                      </span>
                      <h3 className="text-label-lg" style={{ color: 'var(--color-secondary)', marginTop: 4 }}>
                        Smart India Hackathon (SIH) — National Finalist
                      </h3>
                    </div>
                    <span className="editorial-chip">24-Hour Prototype Sprint</span>
                  </div>

                  <p className="text-body-sm text-muted" style={{ marginBottom: 14 }}>
                    Built and shipped a working prototype of a MERN-based internship discovery and recruitment
                    platform featuring AI-driven resume scoring and ATS matching.
                  </p>

                  <ul style={{ paddingLeft: 18, color: '#d1d5db', display: 'flex', flexDirection: 'column', gap: 6, fontSize: 14 }}>
                    <li>Engineered secure JWT authentication, role-based authorization, and candidate tracking workflows.</li>
                    <li>Tested matching algorithms against 100+ simulated profiles with instant ATS scoring.</li>
                    <li>Delivered and pitched the working product within a 24-hour sprint.</li>
                  </ul>
                </div>
              </Reveal>

              {/* Independent Engineering & DSA */}
              <Reveal>
                <div className="editorial-card" style={{ padding: 32 }}>
                  <h3 className="text-label-lg" style={{ color: 'var(--color-secondary)', marginBottom: 12 }}>
                    Continuous DSA &amp; Open Source Work
                  </h3>
                  <p className="text-body-sm text-muted" style={{ marginBottom: 14 }}>
                    Actively practicing Data Structures and Algorithms on LeetCode and GeeksforGeeks,
                    reinforcing foundational concepts in memory management, tree traversals, dynamic
                    programming, and graph theory.
                  </p>
                  <div className="stack-chips-wrap">
                    <span className="editorial-chip">LeetCode</span>
                    <span className="editorial-chip">GeeksforGeeks</span>
                    <span className="editorial-chip">OOP</span>
                    <span className="editorial-chip">Operating Systems</span>
                    <span className="editorial-chip">Computer Networks</span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Sidebar: Education & Highlights */}
            <div>
              <Reveal>
                <div className="about-highlight-box">
                  <h3 className="text-label-lg" style={{ color: 'var(--color-secondary)' }}>
                    Academic Qualifications
                  </h3>
                  <div>
                    {education.map((item) => (
                      <div className="education-item" key={item.degree}>
                        <div className="education-degree">{item.degree}</div>
                        <div className="education-school">{item.school}</div>
                        <div className="education-meta">{item.detail}</div>
                      </div>
                    ))}
                  </div>

                  <hr className="editorial-divider" />

                  <h3 className="text-label-lg" style={{ color: 'var(--color-secondary)' }}>
                    Recognitions
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                      <Award size={18} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: 2 }} />
                      <div className="text-body-sm">
                        <strong style={{ color: 'var(--color-secondary)' }}>Academic Top Rank (9.33 CGPA)</strong>
                        <div className="text-muted">International Institute of Information Technology, Pune (SPPU)</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                      <Rocket size={18} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: 2 }} />
                      <div className="text-body-sm">
                        <strong style={{ color: 'var(--color-secondary)' }}>SIH Hackathon Sprint Prototype</strong>
                        <div className="text-muted">Built full MERN prototype in 24 hours</div>
                      </div>
                    </div>
                  </div>

                  <hr className="editorial-divider" />

                  <a
                    className="btn-primary"
                    href="/Abhay_Golande_Resume_AI_Engineer.docx"
                    download
                    style={{ justifyContent: 'center' }}
                  >
                    Download Complete Résumé <FileDown size={15} />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CallToAction />
    </main>
  );
}

// ==========================================================================
// 5. PROJECTS VIEW (/projects)
// ==========================================================================
function Projects() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Full Stack', 'Frontend', 'AI & ML'];

  const filteredProjects =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <main>
      <PageHero
        eyebrow="Selected Work"
        title="Digital products with interaction at the center."
        description="Featured commercial builds at Landmark Techedge alongside independent full-stack web applications, AI/ML pipelines, and frontend experiments."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {/* Category Filter Pills */}
          <div className="filter-bar" role="tablist" aria-label="Project category filter">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`editorial-chip ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}{' '}
                <span style={{ opacity: 0.6, fontSize: 12 }}>
                  ({cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length})
                </span>
              </button>
            ))}
          </div>

          {/* Project Cards Grid */}
          <div className="projects-cards-grid">
            {filteredProjects.map((project) => (
              <Reveal key={project.id}>
                <article className="editorial-card" id={project.id} style={{ display: 'flex', flexDirection: 'column' }}>
                  <div className="project-card-visual">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                    />
                  </div>

                  <div style={{ padding: '20px 4px 4px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                      <span className="text-caption" style={{ color: 'var(--color-primary)' }}>
                        {project.type}
                      </span>
                      {project.featured && (
                        <span className="status-pill" style={{ padding: '2px 8px', fontSize: 11 }}>
                          Featured
                        </span>
                      )}
                    </div>

                    <h3 className="text-headline-md" style={{ color: 'var(--color-secondary)', fontSize: 22, lineHeight: 1.3, marginBottom: 10 }}>
                      {project.title}
                    </h3>

                    <p className="text-body-sm text-muted" style={{ marginBottom: 16, flex: 1 }}>
                      {project.description}
                    </p>

                    <div style={{ borderTop: '1px solid var(--color-neutral)', paddingTop: 14, marginTop: 'auto' }}>
                      <div className="text-caption text-muted" style={{ marginBottom: 10 }}>
                        {project.stack}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        {project.href ? (
                          <a
                            className="btn-primary"
                            href={project.href}
                            target="_blank"
                            rel="noreferrer"
                            style={{ height: 36, padding: '6px 14px', fontSize: 14 }}
                          >
                            {project.linkLabel || 'Live Demo'} <ArrowUpRight size={14} />
                          </a>
                        ) : (
                          <span className="text-caption text-muted" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <Sparkles size={13} color="var(--color-primary)" /> {project.linkLabel || 'In Progress'}
                          </span>
                        )}

                        <span className="text-caption" style={{ color: '#6b7280' }}>
                          {project.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* GitHub Callout */}
          <Reveal>
            <div
              className="editorial-card"
              style={{
                marginTop: 40,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 16,
                padding: '24px 32px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <GitHubIcon size={24} style={{ color: 'var(--color-secondary)' }} />
                <div>
                  <div style={{ fontWeight: 450, color: 'var(--color-secondary)' }}>
                    Explore open-source repositories &amp; experiments
                  </div>
                  <div className="text-body-sm text-muted">
                    Source code for personal full-stack platforms, utilities, and algorithmic exercises.
                  </div>
                </div>
              </div>

              <a
                className="btn-secondary"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                Visit GitHub <ExternalLink size={14} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CallToAction />
    </main>
  );
}

// ==========================================================================
// 6. CONTACT VIEW (/contact)
// ==========================================================================
function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    try {
      navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // clipboard fallback
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get('name') || '';
    const email = form.get('email') || '';
    const message = form.get('message') || '';
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Hi Abhay,\n\n${message}\n\nFrom: ${name} (${email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Let’s build something meaningful."
        description="I am actively exploring entry-level Software Engineer and Full Stack Developer roles, internships, and collaborative software projects."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="contact-grid">
            {/* Direct Contact Cards */}
            <Reveal>
              <div>
                <h2 className="text-headline-md" style={{ color: 'var(--color-secondary)', marginBottom: 16 }}>
                  Direct Channels
                </h2>
                <p className="text-body-md text-muted">
                  Feel free to send a direct email, give a call, or connect on professional networks.
                  I typically respond within 24 hours.
                </p>

                <div className="contact-options">
                  <div
                    className="contact-card-interactive"
                    onClick={handleCopyEmail}
                    role="button"
                    tabIndex={0}
                    title="Click to copy email address"
                  >
                    <div className="contact-card-info">
                      <span className="contact-card-label">Email · Click to Copy</span>
                      <span className="contact-card-value">{profile.email}</span>
                    </div>
                    <div>
                      {copied ? (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#10b981', fontSize: 13 }}>
                          <Check size={16} /> Copied!
                        </span>
                      ) : (
                        <Copy size={18} style={{ color: 'var(--color-primary)' }} />
                      )}
                    </div>
                  </div>

                  <a className="contact-card-interactive" href={`tel:${profile.phone}`}>
                    <div className="contact-card-info">
                      <span className="contact-card-label">Direct Phone</span>
                      <span className="contact-card-value">{profile.phone}</span>
                    </div>
                    <Phone size={18} style={{ color: 'var(--color-primary)' }} />
                  </a>

                  <a
                    className="contact-card-interactive"
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <div className="contact-card-info">
                      <span className="contact-card-label">LinkedIn</span>
                      <span className="contact-card-value">Connect on LinkedIn</span>
                    </div>
                    <ExternalLink size={18} style={{ color: 'var(--color-primary)' }} />
                  </a>

                  <div className="contact-card-interactive" style={{ cursor: 'default' }}>
                    <div className="contact-card-info">
                      <span className="contact-card-label">Current Base</span>
                      <span className="contact-card-value">{profile.location}</span>
                    </div>
                    <MapPin size={18} style={{ color: 'var(--color-primary)' }} />
                  </div>
                </div>

                <div style={{ marginTop: 24 }}>
                  <a
                    className="btn-primary"
                    href="/Abhay_Golande_Resume_AI_Engineer.docx"
                    download
                  >
                    Download Résumé <FileDown size={15} />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Email Form */}
            <Reveal>
              <div className="editorial-card" style={{ padding: 32 }}>
                <h3 className="text-label-lg" style={{ color: 'var(--color-secondary)', marginBottom: 8 }}>
                  Send a Message
                </h3>
                <p className="text-body-sm text-muted" style={{ marginBottom: 20 }}>
                  This pre-populates an email draft in your default email client ready to send.
                </p>

                <form className="contact-form" onSubmit={handleFormSubmit}>
                  <div className="contact-form-row">
                    <div>
                      <label htmlFor="name" className="text-caption text-muted" style={{ display: 'block', marginBottom: 6 }}>
                        YOUR NAME
                      </label>
                      <input
                        id="name"
                        name="name"
                        required
                        className="editorial-input"
                        placeholder="e.g. Alex Sharma"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="text-caption text-muted" style={{ display: 'block', marginBottom: 6 }}>
                        EMAIL ADDRESS
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        className="editorial-input"
                        placeholder="alex@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="text-caption text-muted" style={{ display: 'block', marginBottom: 6 }}>
                      MESSAGE OR PROJECT SCOPE
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      className="editorial-input"
                      placeholder="Tell me about the engineering role, team, or project idea..."
                    />
                  </div>

                  <button className="btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center' }}>
                    Draft Message <Send size={15} />
                  </button>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}

// ==========================================================================
// MAIN APP COMPONENT
// ==========================================================================
function App() {
  const [showSplash, setShowSplash] = useState(() => {
    try {
      if (typeof window !== 'undefined') {
        const seen = sessionStorage.getItem('abhay_portfolio_intro_seen');
        if (seen === 'true') return false;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      }
      return true;
    } catch {
      return false;
    }
  });

  const handleSplashComplete = () => {
    setShowSplash(false);
    try {
      sessionStorage.setItem('abhay_portfolio_intro_seen', 'true');
    } catch {}
  };

  const [currentPath, setCurrentPath] = useState(() => {
    const path = window.location.pathname;
    return path.endsWith('/') && path.length > 1 ? path.slice(0, -1) : path || '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      setCurrentPath(path.endsWith('/') && path.length > 1 ? path.slice(0, -1) : path || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const page = pageInfo[currentPath] ? currentPath : '/';

  useEffect(() => {
    document.title = pageInfo[page][1];
    if (window.location.hash) {
      setTimeout(() => {
        document.querySelector(window.location.hash)?.scrollIntoView();
      }, 50);
    } else {
      window.scrollTo(0, 0);
    }
  }, [page]);

  const view = {
    '/': <Home />,
    '/about': <About />,
    '/stack': <Stack />,
    '/experience': <Experience />,
    '/projects': <Projects />,
    '/contact': <Contact />,
  }[page];

  return (
    <div className="site-shell">
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      <div className="spatial-atmosphere" aria-hidden="true">
        <div className="spatial-orb orb-1" />
        <div className="spatial-orb orb-2" />
        <div className="spatial-orb orb-3" />
        <div className="spatial-orb orb-4" />
        <div className="spatial-grid-overlay" />
      </div>
      <VisionQuickDock active={page} />
      <Header active={page} />
      {view}
      <Footer />
    </div>
  );
}

export default App;
