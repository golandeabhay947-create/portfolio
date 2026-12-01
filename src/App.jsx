import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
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
  FolderCode,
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
  UserRound,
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

function GitHubIcon({ size = 16, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon({ size = 16, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const navigation = [
  { label: 'Home', href: '/', icon: HomeIcon },
  { label: 'About', href: '/about', icon: UserRound },
  { label: 'Stack', href: '/stack', icon: Layers },
  { label: 'Experience', href: '/experience', icon: Briefcase },
  { label: 'Projects', href: '/projects', icon: FolderCode },
  { label: 'Contact', href: '/contact', icon: Mail },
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
        }, 70);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    } else if (url.hash) {
      document.querySelector(url.hash)?.scrollIntoView({ behavior: 'smooth' });
      return;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
  }
  window.location.href = href;
}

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

// ==========================================================================
// TIME-AWARE MULTILINGUAL INTRO SPLASH SCREEN
// ==========================================================================
function getTimeBasedGreetings() {
  const hour = new Date().getHours();

  // Morning: 5:00 AM - 11:59 AM
  if (hour >= 5 && hour < 12) {
    return {
      period: 'Morning',
      greetings: [
        { lang: 'English', text: 'Good Morning' },
        { lang: 'French', text: 'Bonjour' },
        { lang: 'Spanish', text: 'Buenos días' },
        { lang: 'German', text: 'Guten Morgen' },
        { lang: 'Italian', text: 'Buongiorno' },
        { lang: 'Hindi', text: 'सुप्रभात' },
        { lang: 'Japanese', text: 'おはようございます' },
      ],
    };
  }

  // Afternoon: 12:00 PM - 4:59 PM
  if (hour >= 12 && hour < 17) {
    return {
      period: 'Afternoon',
      greetings: [
        { lang: 'English', text: 'Good Afternoon' },
        { lang: 'French', text: 'Bonjour' },
        { lang: 'Spanish', text: 'Buenas tardes' },
        { lang: 'Italian', text: 'Buon pomeriggio' },
        { lang: 'Hindi', text: 'नमस्ते' },
        { lang: 'Marathi', text: 'नमस्कार' },
        { lang: 'Japanese', text: 'こんにちは' },
      ],
    };
  }

  // Evening: 5:00 PM - 8:59 PM
  if (hour >= 17 && hour < 21) {
    return {
      period: 'Evening',
      greetings: [
        { lang: 'English', text: 'Good Evening' },
        { lang: 'French', text: 'Bonsoir' },
        { lang: 'Spanish', text: 'Buenas noches' },
        { lang: 'Italian', text: 'Buonasera' },
        { lang: 'German', text: 'Guten Abend' },
        { lang: 'Hindi', text: 'शुभ संध्या' },
        { lang: 'Japanese', text: 'こんばんは' },
      ],
    };
  }

  // Night: 9:00 PM - 4:59 AM
  return {
    period: 'Night',
    greetings: [
      { lang: 'English', text: 'Good Night' },
      { lang: 'French', text: 'Bonne nuit' },
      { lang: 'Spanish', text: 'Buenas noches' },
      { lang: 'German', text: 'Gute Nacht' },
      { lang: 'Italian', text: 'Buonanotte' },
      { lang: 'Hindi', text: 'शुभ रात्रि' },
      { lang: 'Japanese', text: 'おやすみ' },
    ],
  };
}

function SplashScreen({ onComplete }) {
  const [{ greetings }] = useState(() => getTimeBasedGreetings());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete();
      return undefined;
    }

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev < greetings.length - 1) {
          return prev + 1;
        }
        clearInterval(interval);
        setTimeout(() => {
          setIsFading(true);
          setTimeout(() => {
            onComplete();
          }, 580);
        }, 420);
        return prev;
      });
    }, 480);

    return () => clearInterval(interval);
  }, [greetings.length, onComplete]);

  const handleSkip = () => {
    setIsFading(true);
    setTimeout(() => {
      onComplete();
    }, 260);
  };

  return (
    <div
      className={`splash-overlay ${isFading ? 'fade-out' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome Introduction"
    >
      <div className="splash-ambient-glow" />

      <div className="splash-content">
        {/* Smaller, refined name signature */}
        <div className="splash-name-signature">
          <span className="brand-dot" />
          <span className="splash-name-text">Abhay Golande</span>
        </div>

        {/* Dominant, large time-aware multilingual greeting */}
        <div className="splash-greeting-stage">
          <span className="splash-greeting-text" key={currentIndex}>
            {greetings[currentIndex].text}
          </span>
          <span className="splash-greeting-meta">{greetings[currentIndex].lang}</span>
        </div>

        {/* Sleek minimal 2px blue/cyan loading line */}
        <div className="splash-progress-track" aria-hidden="true">
          <div
            className="splash-progress-bar"
            style={{ width: `${((currentIndex + 1) / greetings.length) * 100}%` }}
          />
        </div>
      </div>

      <button
        className="splash-skip-btn"
        onClick={handleSkip}
        type="button"
        aria-label="Skip Introduction"
      >
        Skip intro <ArrowRight size={13} />
      </button>
    </div>
  );
}

// Intersection Observer Reveal (respects prefers-reduced-motion)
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
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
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

// Floating Spatial Quick Dock
function VisionQuickDock({ active }) {
  return (
    <nav className="vision-quick-dock" aria-label="Spatial Quick Dock">
      {navigation.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={active === item.href ? 'active' : ''}
            aria-label={item.label}
          >
            <Icon size={18} />
            <span className="dock-tooltip">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

// Global Glass Navbar with Icons, Scroll Readability & Animated Sliding Active Pill
function Header({ active }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const navRef = useRef(null);
  const itemRefs = useRef({});

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useLayoutEffect(() => {
    const updatePill = () => {
      const activeEl = itemRefs.current[active];
      const navEl = navRef.current;
      if (activeEl && navEl) {
        setPillStyle({
          left: activeEl.offsetLeft,
          width: activeEl.offsetWidth,
          opacity: 1,
        });
      }
    };

    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [active]);

  return (
    <div className="site-header-wrapper">
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="header-inner">
          <Link className="header-brand" href="/" aria-label="Abhay Golande Portfolio Home">
            <span className="brand-dot" aria-hidden="true" />
            <span className="brand-title">Abhay Golande</span>
            <span className="brand-role">· Full Stack / IT Engineering</span>
          </Link>

          <nav ref={navRef} className="desktop-nav" aria-label="Main Navigation">
            <span
              className="nav-active-pill"
              aria-hidden="true"
              style={{
                width: `${pillStyle.width}px`,
                transform: `translate3d(${pillStyle.left}px, 0, 0)`,
                opacity: pillStyle.opacity,
              }}
            />
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-nav={item.href}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  ref={(el) => {
                    itemRefs.current[item.href] = el;
                  }}
                >
                  <span className="nav-icon" aria-hidden="true">
                    <Icon size={15} strokeWidth={2} />
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="header-right">
            <div className="status-pill header-clock-pill" title="Live Local Time in Pune, India">
              <span className="pulse-indicator" />
              <span>
                Pune, IN · <PuneClock />
              </span>
            </div>

            <Link className="btn-secondary header-cta" href="/contact">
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
          <div className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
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
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = active === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`mobile-drawer-link ${isActive ? 'active' : ''}`}
                    onClick={closeMenu}
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="status-pill" style={{ display: 'inline-flex', width: 'fit-content' }}>
                <span className="pulse-indicator" />
                <span>
                  Pune, IN · <PuneClock />
                </span>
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

// Footer with Matching Animated Icons
function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-statement">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <span className="brand-dot" />
              <span className="text-label-lg">Abhay Golande</span>
            </div>
            <p className="text-body-sm text-muted">
              IT Engineering student and Full Stack Developer focused on polished, responsive web
              experiences, robust architecture, and modern full-stack development. Currently
              interning at Landmark Techedge.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer Navigation">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href}>
                  <Icon size={14} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="footer-bottom">
          <div>
            © {new Date().getFullYear()} Abhay Golande · Pune, Maharashtra, India ·{' '}
            <span style={{ color: 'var(--text-secondary)' }}>
              Local Time: <PuneClock />
            </span>
          </div>

          <div className="footer-socials">
            <a
              className="footer-social-pill"
              data-social="github"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
            >
              <span className="footer-icon" aria-hidden="true">
                <GitHubIcon size={15} />
              </span>
              <span>GitHub</span>
              <ArrowUpRight size={13} className="footer-ext-arrow" />
            </a>

            <a
              className="footer-social-pill"
              data-social="linkedin"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
            >
              <span className="footer-icon" aria-hidden="true">
                <LinkedInIcon size={15} />
              </span>
              <span>LinkedIn</span>
              <ArrowUpRight size={13} className="footer-ext-arrow" />
            </a>

            <a
              className="footer-social-pill"
              data-social="email"
              href={`mailto:${profile.email}`}
              aria-label="Send Email"
            >
              <span className="footer-icon" aria-hidden="true">
                <Mail size={15} />
              </span>
              <span>Email</span>
              <ArrowUpRight size={13} className="footer-ext-arrow" />
            </a>

            <a
              className="footer-social-pill"
              data-social="resume"
              href="/Abhay_Golande_Resume_AI_Engineer.docx"
              download
              aria-label="Download Resume"
            >
              <span className="footer-icon" aria-hidden="true">
                <FileDown size={15} />
              </span>
              <span>Résumé</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Reusable Page Hero
function PageHero({ eyebrow, title, description }) {
  return (
    <section className="section" style={{ paddingBottom: 'clamp(24px, 3vw, 40px)' }}>
      <div className="container">
        <Reveal>
          <div style={{ maxWidth: 840 }}>
            {eyebrow && <div className="section-eyebrow">{eyebrow}</div>}
            <h1 className="text-headline-lg" style={{ marginBottom: 18 }}>
              {title}
            </h1>
            {description && (
              <p className="text-body-lg" style={{ maxWidth: 680 }}>
                {description}
              </p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Reusable Project Card Component
function getBadgeClass(badge) {
  if (badge === 'Featured') return 'chip-subtle chip-accent';
  if (badge === 'In Development') return 'chip-subtle chip-amber';
  if (badge === 'Internship Project' || badge === 'Smart India Hackathon') return 'chip-subtle chip-blue';
  return 'chip-subtle';
}

function ProjectCard({ project, featuredPrimary = false }) {
  return (
    <Reveal className={featuredPrimary ? 'project-card is-featured-primary' : 'project-card'}>
      <article
        className={`editorial-card project-card ${featuredPrimary ? 'is-featured-primary' : ''}`}
        id={project.id}
        style={{ height: '100%' }}
      >
        <div className="project-card-visual">
          <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
        </div>

        <div className="project-card-body">
          <div className="project-badges-row">
            {project.badges?.map((badge) => (
              <span className={getBadgeClass(badge)} key={badge}>
                {badge}
              </span>
            ))}
          </div>

          <h3 className="project-card-title">{project.title}</h3>
          <p className="project-card-desc">{project.description}</p>

          <div className="project-card-footer">
            <div className="project-stack-line">{project.stack}</div>

            <div className="project-actions-row">
              {project.href ? (
                <a
                  className="btn-primary"
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{ minHeight: 38, padding: '7px 16px', fontSize: '0.86rem' }}
                >
                  {project.linkLabel || 'Live Demo'}
                  <span className="project-action-arrow" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </a>
              ) : (
                <span
                  className="text-caption"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    color: 'var(--accent-secondary)',
                  }}
                >
                  <Sparkles size={13} />
                  {project.linkLabel || project.type}
                </span>
              )}

              <span className="text-caption" style={{ color: 'var(--text-muted)' }}>
                {project.category}
              </span>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

// Global Call to Action Strip
function CallToAction() {
  return (
    <Reveal>
      <section className="section" data-section="/contact" style={{ paddingTop: 0 }}>
        <div className="container">
          <div
            className="editorial-card"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 24,
              padding: 'clamp(28px, 4.5vw, 56px)',
            }}
          >
            <div style={{ maxWidth: 580 }}>
              <div className="section-eyebrow">Let’s Collaborate</div>
              <h2 className="text-headline-md" style={{ marginBottom: 12 }}>
                Have an interesting problem to solve?
              </h2>
              <p className="text-body-md">
                Open to entry-level software engineering roles, internships, and high-impact web
                engineering collaborations.
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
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
  const homeProjects = projects.slice(0, 6);

  return (
    <main>
      {/* Hero Section */}
      <section className="hero-section" data-section="/">
        <div className="container">
          <div className="hero-glass-window">
            <div className="window-controls-bar">
              <div className="window-dots" aria-hidden="true">
                <span className="window-dot dot-red" />
                <span className="window-dot dot-yellow" />
                <span className="window-dot dot-green" />
              </div>
              <div className="status-pill" style={{ padding: '4px 14px', fontSize: '0.75rem' }}>
                <span>spatial://abhay-golande.dev</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="text-caption text-muted">Full Stack · Spatial UI</span>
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
                      style={{ marginLeft: 4 }}
                    >
                      Download CV <ArrowDownRight size={14} />
                    </a>
                  </div>

                  <div className="hero-location-bar">
                    <span className="hero-info-item">
                      <MapPin size={14} style={{ color: 'var(--accent-secondary)' }} />
                      Pune, Maharashtra, India
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="hero-info-item">
                      <Briefcase size={14} style={{ color: 'var(--accent-secondary)' }} />
                      Landmark Techedge Intern
                    </span>
                  </div>
                </div>
              </Reveal>

              {/* Futuristic Dark Developer Workspace Visual */}
              <Reveal>
                <div className="hero-visual-col">
                  <div className="hero-portrait-frame">
                    <img
                      className="hero-portrait-img"
                      src="/assets/hero-workspace.jpg"
                      alt="Abhay Golande Development Workspace"
                      loading="eager"
                    />
                    <div className="hero-portrait-caption">
                      <span>Abhay Golande</span>
                      <span style={{ color: 'var(--accent-secondary)' }}>IIIT Pune · 2027</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Commercial Experience (Landmark Techedge) */}
      <section className="section" data-section="/experience" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <div className="container">
          <Reveal>
            <div className="landmark-banner">
              <div className="landmark-header-row">
                <div>
                  <span className="landmark-tag">
                    <Briefcase size={14} /> Featured Commercial Experience
                  </span>
                  <h2 className="text-headline-md" style={{ marginTop: 8 }}>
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
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: 8,
                      }}
                    >
                      <span className="text-label-sm" style={{ color: 'var(--accent-secondary)' }}>
                        Track 01
                      </span>
                      <span className="chip-subtle">Healthcare</span>
                    </div>
                    <h4>TRIO HMS — Hospital Management System</h4>
                    <p>
                      Designing UI/UX and developing responsive web interfaces for hospital operations,
                      patient data telemetry, and bed-tracking components with Landmark Techedge.
                    </p>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                    }}
                  >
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
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: 8,
                      }}
                    >
                      <span className="text-label-sm" style={{ color: 'var(--accent-secondary)' }}>
                        Track 02
                      </span>
                      <span className="chip-subtle">Industrial Trading</span>
                    </div>
                    <h4>JBT Trader — Dynamic Trading Portal</h4>
                    <p>
                      Designing and engineering an animated customer experience with smooth scroll
                      storytelling, dynamic viscosity calculators, and modern B2B interactions.
                    </p>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                    }}
                  >
                    <span
                      className="text-caption text-muted"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                    >
                      <Sparkles size={12} color="var(--accent-secondary)" /> In Active Production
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
      <section className="section" style={{ paddingBottom: 'clamp(28px, 4vw, 48px)' }}>
        <div className="container">
          <div className="metrics-grid">
            {[
              { number: '9.33', label: 'B.E. CGPA (SPPU)', sub: 'Academic Top Rank' },
              { number: `${projects.length}+`, label: 'Projects & Builds', sub: 'Full Stack, Backend & AI' },
              { number: '24 hr', label: 'SIH Hackathon Sprint', sub: 'National Finalist' },
              { number: '2027', label: 'Expected Graduation', sub: 'IIIT Pune (SPPU)' },
            ].map((metric) => (
              <Reveal key={metric.label}>
                <div className="metric-box">
                  <div className="metric-number">{metric.number}</div>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.96rem', marginBottom: 4 }}>
                    {metric.label}
                  </div>
                  <div className="metric-label">{metric.sub}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Projects Showcase Gallery (Replaces plain text rows) */}
      <section className="section" data-section="/projects">
        <div className="container">
          <Reveal>
            <div className="section-header-row">
              <div>
                <div className="section-eyebrow">Selected Work</div>
                <h2 className="text-headline-md">Featured Projects &amp; Case Studies</h2>
              </div>
              <Link className="btn-secondary" href="/projects">
                All Projects ({projects.length}) <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>

          <div className="projects-showcase-grid has-featured-hierarchy">
            {homeProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                featuredPrimary={index === 0}
              />
            ))}
          </div>

          <div style={{ marginTop: 34, textAlign: 'center' }}>
            <Link className="btn-link" href="/projects">
              Explore all {projects.length} projects with technical breakdowns <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Engineering Perspective / About Preview */}
      <section className="section" data-section="/about" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="about-split">
              <div>
                <div className="section-eyebrow">Engineering Perspective</div>
                <h2 className="text-headline-md" style={{ marginBottom: 20 }}>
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
                <div style={{ marginTop: 26 }}>
                  <Link className="btn-secondary" href="/about">
                    Read more about my background <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              <div className="about-highlight-box">
                <h3 className="text-label-lg">Core Competencies</h3>
                <div className="stack-chips-wrap">
                  {[
                    'React.js',
                    'Node.js',
                    'Express.js',
                    'MongoDB',
                    'Python',
                    'Java',
                    'GSAP',
                    'RESTful APIs',
                    'JWT Auth',
                    'Docker',
                    'AWS',
                  ].map((tag) => (
                    <span className="editorial-chip" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <hr className="editorial-divider" />

                <div>
                  <h4 className="text-body-sm" style={{ color: 'var(--text-primary)', marginBottom: 8 }}>
                    Current Education
                  </h4>
                  <div className="education-degree">B.E. Information Technology</div>
                  <div className="education-school">IIIT Pune (SPPU) · CGPA 9.33 / 10</div>
                  <div className="education-meta">Expected Graduation: May 2027</div>
                </div>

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
                <h2 className="text-headline-md" style={{ marginBottom: 20 }}>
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

                <div style={{ marginTop: 32 }}>
                  <h3 className="text-label-lg" style={{ marginBottom: 14 }}>
                    What I care about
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

            <Reveal>
              <div className="about-highlight-box">
                <h3 className="text-label-lg">At a Glance</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <div className="text-caption text-muted">ACADEMIC CGPA</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>9.33 / 10</div>
                  </div>
                  <div>
                    <div className="text-caption text-muted">LOCATION</div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 500 }}>Pune, India</div>
                  </div>
                  <div>
                    <div className="text-caption text-muted">GRADUATION</div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 500 }}>May 2027</div>
                  </div>
                  <div>
                    <div className="text-caption text-muted">AVAILABILITY</div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#34D399' }}>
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

                <h3 className="text-label-lg">Education</h3>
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

                <h3 className="text-label-lg">Certifications &amp; Learning</h3>
                <ul
                  style={{
                    paddingLeft: 18,
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  {certifications.map((cert) => (
                    <li key={cert} className="text-body-sm">
                      {cert}
                    </li>
                  ))}
                </ul>

                <hr className="editorial-divider" />

                <h3 className="text-label-lg">Key Achievements</h3>
                <ul
                  style={{
                    paddingLeft: 18,
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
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
                      <Icon size={18} style={{ color: 'var(--accent-secondary)' }} />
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
            <div className="editorial-card" style={{ marginTop: 28, padding: 30 }}>
              <h3 className="text-label-lg" style={{ marginBottom: 10 }}>
                How I approach a new tool
              </h3>
              <p className="text-body-md" style={{ maxWidth: 840 }}>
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
        eyebrow="Experience & Timeline"
        title="Engineering live products at Landmark Techedge."
        description="My current internship brings together product thinking, responsive frontend architecture, and interactive web motion across hospital management and industrial platforms."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="about-split">
            <div className="timeline-track">
              {/* Landmark Techedge Detailed Breakdown */}
              <Reveal>
                <div className="editorial-card timeline-node" style={{ padding: 30 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 12,
                      marginBottom: 16,
                    }}
                  >
                    <div>
                      <span className="landmark-tag">
                        <Briefcase size={14} /> Active Internship
                      </span>
                      <h3 className="text-headline-md" style={{ marginTop: 6 }}>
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

                  <p className="text-body-md" style={{ marginBottom: 20 }}>
                    Working directly on enterprise web platforms, bridging design systems with
                    modular frontend components and contributing to selected backend endpoints.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                    <div className="landmark-item">
                      <div>
                        <div style={{ fontWeight: 600, marginBottom: 6 }}>
                          1. TRIO HMS — Hospital Management System
                        </div>
                        <p style={{ marginBottom: 10 }}>
                          A comprehensive hospital management portal designed to streamline workflows
                          between administration, doctors, and bed telemetry.
                        </p>
                        <ul
                          style={{
                            paddingLeft: 18,
                            color: 'var(--text-secondary)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 6,
                            fontSize: '0.88rem',
                          }}
                        >
                          <li>Designing UI/UX and developing responsive web interfaces for hospital operations.</li>
                          <li>Refining frontend telemetry components for usability, bed tracking, and patient records.</li>
                          <li>Contributing to selected backend development tasks with the engineering team.</li>
                        </ul>
                      </div>
                      <div>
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

                    <div className="landmark-item">
                      <div>
                        <div style={{ fontWeight: 600, marginBottom: 6 }}>
                          2. JBT Trader — Industrial Grease &amp; Trading Platform
                        </div>
                        <p style={{ marginBottom: 10 }}>
                          An animated digital experience for an industrial lubricant manufacturer and trader,
                          focusing on brand differentiation and interactive customer utilities.
                        </p>
                        <ul
                          style={{
                            paddingLeft: 18,
                            color: 'var(--text-secondary)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 6,
                            fontSize: '0.88rem',
                          }}
                        >
                          <li>Designing and developing a fully animated, highly interactive customer portal.</li>
                          <li>Implementing smooth scroll effects, interface animations, and custom transitions.</li>
                          <li>Building dynamic viscosity calculators and digital brand assets.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Smart India Hackathon Milestone */}
              <Reveal>
                <div className="editorial-card timeline-node" style={{ padding: 30 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 8,
                      marginBottom: 12,
                    }}
                  >
                    <div>
                      <span className="section-eyebrow" style={{ marginBottom: 4 }}>
                        Competitive Sprint
                      </span>
                      <h3 className="text-label-lg">
                        Smart India Hackathon (SIH) — National Finalist
                      </h3>
                    </div>
                    <span className="editorial-chip">24-Hour Prototype Sprint</span>
                  </div>

                  <p className="text-body-sm" style={{ marginBottom: 14 }}>
                    Built and shipped a working prototype of a MERN-based internship discovery and recruitment
                    platform featuring AI-driven resume scoring and ATS matching.
                  </p>

                  <ul
                    style={{
                      paddingLeft: 18,
                      color: 'var(--text-secondary)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 6,
                      fontSize: '0.88rem',
                    }}
                  >
                    <li>Engineered secure JWT authentication, role-based authorization, and candidate tracking workflows.</li>
                    <li>Tested matching algorithms against 100+ simulated profiles with instant ATS scoring.</li>
                    <li>Delivered and pitched the working product within a 24-hour sprint.</li>
                  </ul>
                </div>
              </Reveal>

              {/* Independent Engineering & DSA */}
              <Reveal>
                <div className="editorial-card timeline-node" style={{ padding: 30 }}>
                  <h3 className="text-label-lg" style={{ marginBottom: 12 }}>
                    Continuous DSA &amp; Open Source Work
                  </h3>
                  <p className="text-body-sm" style={{ marginBottom: 14 }}>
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
                  <h3 className="text-label-lg">Academic Qualifications</h3>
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

                  <h3 className="text-label-lg">Recognitions</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                      <Award size={18} style={{ color: 'var(--accent-secondary)', flexShrink: 0, marginTop: 2 }} />
                      <div className="text-body-sm">
                        <strong style={{ color: 'var(--text-primary)' }}>
                          Academic Top Rank (9.33 CGPA)
                        </strong>
                        <div className="text-muted">
                          International Institute of Information Technology, Pune (SPPU)
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                      <Rocket size={18} style={{ color: 'var(--accent-secondary)', flexShrink: 0, marginTop: 2 }} />
                      <div className="text-body-sm">
                        <strong style={{ color: 'var(--text-primary)' }}>
                          SIH Hackathon Sprint Prototype
                        </strong>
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
  const categories = ['All', 'Full Stack', 'Frontend', 'AI & ML', 'Backend'];

  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <main>
      <PageHero
        eyebrow="Selected Work"
        title="Digital products with interaction at the center."
        description="Featured commercial builds at Landmark Techedge alongside independent full-stack web applications, backend services, AI/ML pipelines, and frontend experiments."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label="Project category filter">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                className={`editorial-chip ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}{' '}
                <span style={{ opacity: 0.65, fontSize: '0.78rem' }}>
                  (
                  {cat === 'All'
                    ? projects.length
                    : projects.filter((p) => p.category === cat).length}
                  )
                </span>
              </button>
            ))}
          </div>

          <div
            className={`projects-showcase-grid ${
              filter === 'All' ? 'has-featured-hierarchy' : ''
            }`}
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                featuredPrimary={filter === 'All' && index === 0}
              />
            ))}
          </div>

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
                padding: '24px 30px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <GitHubIcon size={24} style={{ color: 'var(--accent-secondary)' }} />
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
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
            <Reveal>
              <div>
                <h2 className="text-headline-md" style={{ marginBottom: 14 }}>
                  Direct Channels
                </h2>
                <p className="text-body-md">
                  Feel free to send a direct email, give a call, or connect on professional networks.
                  I typically respond within 24 hours.
                </p>

                <div className="contact-options">
                  <div
                    className="contact-card-interactive"
                    onClick={handleCopyEmail}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') handleCopyEmail();
                    }}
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
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                            color: '#34D399',
                            fontSize: '0.84rem',
                            fontWeight: 500,
                          }}
                        >
                          <Check size={16} /> Copied!
                        </span>
                      ) : (
                        <Copy size={18} style={{ color: 'var(--accent-secondary)' }} />
                      )}
                    </div>
                  </div>

                  <a className="contact-card-interactive" href={`tel:${profile.phone}`}>
                    <div className="contact-card-info">
                      <span className="contact-card-label">Direct Phone</span>
                      <span className="contact-card-value">{profile.phone}</span>
                    </div>
                    <Phone size={18} style={{ color: 'var(--accent-secondary)' }} />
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
                    <ExternalLink size={18} style={{ color: 'var(--accent-secondary)' }} />
                  </a>

                  <div className="contact-card-interactive" style={{ cursor: 'default' }}>
                    <div className="contact-card-info">
                      <span className="contact-card-label">Current Base</span>
                      <span className="contact-card-value">{profile.location}</span>
                    </div>
                    <MapPin size={18} style={{ color: 'var(--accent-secondary)' }} />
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

            <Reveal>
              <div className="editorial-card" style={{ padding: 30 }}>
                <h3 className="text-label-lg" style={{ marginBottom: 8 }}>
                  Send a Message
                </h3>
                <p className="text-body-sm" style={{ marginBottom: 20 }}>
                  This pre-populates an email draft in your default email client ready to send.
                </p>

                <form className="contact-form" onSubmit={handleFormSubmit}>
                  <div className="contact-form-row">
                    <div>
                      <label
                        htmlFor="name"
                        className="text-caption text-muted"
                        style={{ display: 'block', marginBottom: 6 }}
                      >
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
                      <label
                        htmlFor="email"
                        className="text-caption text-muted"
                        style={{ display: 'block', marginBottom: 6 }}
                      >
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
                    <label
                      htmlFor="message"
                      className="text-caption text-muted"
                      style={{ display: 'block', marginBottom: 6 }}
                    >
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

                  <button
                    className="btn-primary"
                    type="submit"
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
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

  const [scrollActiveSection, setScrollActiveSection] = useState('/');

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
    setScrollActiveSection(page);
    if (window.location.hash) {
      setTimeout(() => {
        document.querySelector(window.location.hash)?.scrollIntoView();
      }, 60);
    } else {
      window.scrollTo(0, 0);
    }
  }, [page]);

  // Active section detection while scrolling on the Home page
  useEffect(() => {
    if (page !== '/') return undefined;

    let rafId = null;
    const updateActiveSection = () => {
      rafId = null;
      const sections = Array.from(document.querySelectorAll('[data-section]'));
      if (!sections.length) return;

      // Near bottom of page -> highlight Contact CTA
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        setScrollActiveSection('/contact');
        return;
      }

      const thresholdY = window.innerHeight * 0.38;
      let currentSection = '/';
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= thresholdY) {
          const target = sec.getAttribute('data-section');
          if (target) currentSection = target;
        }
      }
      setScrollActiveSection(currentSection);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [page]);

  const activeNav = page === '/' ? scrollActiveSection : page;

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
        <div className="spatial-grid-overlay" />
      </div>
      <VisionQuickDock active={activeNav} />
      <Header active={activeNav} />
      <div key={page} className="page-transition-stage">
        {view}
      </div>
      <Footer />
    </div>
  );
}

export default App;
