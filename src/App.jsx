import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  Award,
  BriefcaseBusiness,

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
  '/': ['Home', 'Abhay Golande — Software Engineer'],
  '/about': ['About', 'About Abhay Golande'],
  '/stack': ['Stack', 'Technology stack — Abhay Golande'],
  '/experience': ['Experience', 'Experience & education — Abhay Golande'],
  '/projects': ['Projects', 'Projects — Abhay Golande'],
  '/contact': ['Contact', 'Contact Abhay Golande'],
};

// Reveal each section once as it enters the viewport; honor reduced-motion preferences.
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
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.unobserve(node);
      }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${delay ? `reveal-delay-${delay}` : ''} ${className}`}>{children}</div>;
}

function ThemeToggle({ theme, onToggle }) {
  const lightMode = theme === 'light';
  return <button className="theme-toggle" type="button" onClick={onToggle} aria-label={`Switch to ${lightMode ? 'dark' : 'light'} theme`} aria-pressed={lightMode} title={`Switch to ${lightMode ? 'dark' : 'light'} theme`}>
    {lightMode ? <Moon size={17} /> : <Sun size={17} />}<span>{lightMode ? 'Dark' : 'Light'} mode</span>
  </button>;
}

function Header({ active, theme, onThemeToggle }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="/" aria-label="Abhay Golande home"><img src="/assets/wordmark.png" alt="Abhay Golande Engineering Portfolio" /></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => <a key={item.href} className={`nav-link ${active === item.href ? 'active' : ''}`} href={item.href}>{item.label}</a>)}
        </nav>
        <ThemeToggle theme={theme} onToggle={onThemeToggle} />
        <a className="header-cta" href="/contact">Let’s connect <ArrowRight size={15} /></a>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">
        {navigation.map((item) => <a key={item.href} onClick={closeMenu} className={`nav-link ${active === item.href ? 'active' : ''}`} href={item.href}>{item.label}</a>)}
        <a className="header-cta" onClick={closeMenu} href="/contact">Let’s connect <ArrowRight size={15} /></a>
      </nav>}
    </header>
  );
}

function Footer() {
  return <footer className="site-footer">
    <div className="container">
      <div className="footer-top">
        <div>
          <a className="brand footer-brand" href="/" aria-label="Back to home"><img src="/assets/wordmark.png" alt="Abhay Golande" /></a>
          <div className="footer-note">Building thoughtful software, one idea at a time.</div>
        </div>
        <div className="footer-links">{navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Abhay Golande · Pune, India</span>
        <div className="social-links">
          <a className="social-link" href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Code2 size={16} /></a>
          <a className="social-link" href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><BriefcaseBusiness size={16} /></a>
          <a className="social-link" href={`mailto:${profile.email}`} aria-label="Email"><Mail size={16} /></a>
        </div>
      </div>
    </div>
  </footer>;
}

function PageHero({ eyebrow, title, description }) {
  return <section className="page-hero"><div className="container"><div className="page-hero-card">
    <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
    <h1>{title}</h1><p>{description}</p>
  </div></div></section>;
}

const modules = [
  { href: '/about', title: 'A little about me', text: 'The person behind the pixels: my path, perspective, and what I’m looking to build next.', icon: Sparkles },
  { href: '/stack', title: 'Tools I work with', text: 'A considered toolkit spanning frontend, backend, product design, motion, and the fundamentals.', icon: Layers3, tags: ['React', 'Tailwind', 'Node.js', 'Figma'] },
  { href: '/experience', title: 'My journey so far', text: 'Projects, learning milestones, and the experiences shaping my engineering craft.', icon: BriefcaseBusiness },
  { href: '/projects', title: 'Selected projects', text: 'A closer look at practical products and experiments built to solve real problems.', icon: Code2 },
  { href: '/contact', title: 'Let’s make something', text: 'Open to entry-level software engineering roles, internships, and thoughtful collaborations.', icon: MessageCircle },
];

function LandmarkFeature({ timeline = false }) {
  return <article className={`surface-card landmark-feature ${timeline ? 'timeline-card' : ''}`}>
    <div className="landmark-topline">
      <span className="landmark-company-mark"><BriefcaseBusiness size={19} /></span>
      <span className="current-badge"><span className="pulse-dot" />Currently working here <b>Internship</b></span>
    </div>
    <div className="landmark-heading">
      <div><span className="landmark-kicker">Featured experience · Landmark Techedge</span><h2>Web &amp; UI/UX Development</h2><p>October 2026 – Present <span>·</span> Product design &amp; frontend development</p></div>
      <span className="landmark-orbit" aria-hidden="true"><Sparkles size={23} /></span>
    </div>
    <div className="landmark-projects">
      <div className="landmark-project"><span className="landmark-project-icon"><Layers3 size={16} /></span><div><b>Project 1 · TRIO HMS</b><p>Hospital management system</p>{timeline && <ul><li>Designing UI/UX and developing web interfaces for real-world hospital workflows.</li><li>Refining responsive frontend components to improve usability.</li><li>Contributing to selected backend development tasks with the project team.</li></ul>}<a href="/projects#trio-hms">Explore project <ArrowRight size={13} /></a></div></div>
      <div className="landmark-project"><span className="landmark-project-icon cyan"><Sparkles size={16} /></span><div><b>Project 2 · JBT Trader</b><p>Industrial grease &amp; trading platform</p>{timeline && <ul><li>Designing and developing an animated, highly interactive website.</li><li>Building smooth-scroll effects, interface animations, and custom transitions.</li><li>Elevating the brand experience through responsive visual storytelling.</li></ul>}<a href="/projects#jbt-trader">Explore project <ArrowRight size={13} /></a></div></div>
    </div>
  </article>;
}

function ProjectArtwork({ project }) {
  const label = project.visual === 'trio' ? 'TRIO HMS' : project.visual === 'jbt' ? 'JBT / TRADER' : 'BUILD / CREATE';
  const sublabel = project.visual === 'trio' ? 'CARE OPERATIONS' : project.visual === 'jbt' ? 'INDUSTRIAL COMMERCE' : 'SELECTED WORK';
  return <div className={`project-visual visual-${project.visual || 'default'}`} aria-hidden="true"><span className="visual-sublabel">{sublabel}</span><strong>{label}</strong><span className="visual-lines"><i /><i /><i /></span><span className="visual-spark"><ArrowDownRight size={24} /></span></div>;
}

function ProjectCard({ project, index = 0 }) {
  return <Reveal delay={(index % 3) + 1}><article className={`surface-card project-card ${project.featured ? 'project-featured' : ''}`} id={project.id}>
    <ProjectArtwork project={project} />
    <span className="project-type">{project.type}</span><h2>{project.title}</h2><p>{project.description}</p>
    <div className="project-tags">{project.stack.split(' · ').slice(0, 4).map((tag) => <span className="chip" key={tag}>{tag}</span>)}</div>
    <div className="project-stack">{project.stack}</div>
    {project.href ? <a className="text-link" href={project.href} target="_blank" rel="noreferrer">{project.linkLabel || 'View project'} <ExternalLink size={14} /></a> : <span className="text-link project-status">{project.linkLabel || 'Project details'} <Sparkles size={14} /></span>}
  </article></Reveal>;
}

function Home() {
  return <>
    <main>
      <section className="hero"><div className="container"><div className="hero-panel">
        <img className="hero-art" src="/assets/hero.png" alt="Laptop surrounded by software development, cloud, and AI icons" />
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" />Front-End Developer · UI/UX Engineer</span>
          <h1>Designing the <span>web in motion.</span></h1>
          <p>I’m Abhay Golande, an IT Engineering student and Front-End Developer currently interning at Landmark Techedge. I shape intuitive interfaces and interactive digital experiences.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="/projects">View my work <ArrowRight size={16} /></a>
            <a className="button button-secondary" href="/contact">Hire me <Send size={15} /></a>
          </div>
          <div className="hero-footnote"><span className="status-dot" />Currently interning at Landmark Techedge</div>
        </div>
        <div className="hero-spacer" aria-hidden="true" />
      </div></div></section>

      <div className="container featured-experience-wrap"><Reveal><LandmarkFeature /></Reveal></div>

      <div className="container metrics" aria-label="Portfolio highlights">
        {[['9.33', 'B.E. CGPA'], ['6+', 'Projects built'], ['24 hr', 'Hackathon sprint'], ['2027', 'Graduation year']].map(([value, label], index) => <Reveal key={label} delay={index % 3 + 1}><div className="metric-card"><span className="metric-value">{value}</span><span className="metric-label">{label}</span></div></Reveal>)}
      </div>

      <section className="section"><div className="container">
        <Reveal><div className="section-heading"><div><span className="eyebrow"><span className="eyebrow-dot" />Explore the portfolio</span><h2>Everything I bring to the table.</h2></div><p>A quick tour through my background, technical toolkit, experience, and the work I’m proud to share.</p></div></Reveal>
        <div className="module-grid">{modules.map(({ href, title, text, icon: Icon, tags }, index) => <Reveal key={href} delay={(index % 3) + 1}><article className="module-card">
          <div className="module-top"><span className="module-icon"><Icon size={21} /></span><span className="module-number">0{index + 1} / 05</span></div>
          <h3>{title}</h3><p>{text}</p>
          {tags && <div className="module-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>}
          <a className="text-link" href={href}>See in detail <ArrowRight size={15} /></a>
        </article></Reveal>)}</div>
      </div></section>

      <section className="section home-project-section"><div className="container">
        <Reveal><div className="section-heading"><div><span className="eyebrow"><span className="eyebrow-dot" />On the workbench</span><h2>Currently shaping these experiences.</h2></div><p>Two active product tracks with distinct audiences, challenges, and interaction patterns.</p></div></Reveal>
        <div className="project-grid">{projects.filter((project) => project.featured).slice(0, 2).map((project, index) => <ProjectCard project={project} index={index} key={project.title} />)}</div>
        <a className="text-link all-projects-link" href="/projects">Browse all projects <ArrowRight size={15} /></a>
      </div></section>

      <div className="container"><CallToAction /></div>
    </main>
  </>;
}

function CallToAction() {
  return <Reveal><section className="cta-strip"><div><h2>Have a good problem to solve?</h2><p>I’d love to hear what you’re building and how I can contribute.</p></div><a className="button" href="/contact">Start a conversation <ArrowRight size={15} /></a></section></Reveal>;
}

function About() {
  return <main><PageHero eyebrow="About me" title={<>Curious by nature.<br />Engineer by choice.</>} description="I’m an Information Technology student who loves connecting solid engineering fundamentals with ideas that make technology more useful." />
    <section className="content-section"><div className="container content-grid">
      <Reveal><article className="surface-card prose-card"><span className="eyebrow"><span className="eyebrow-dot" />My story</span><h2 style={{ marginTop: 14 }}>Building with purpose</h2><p>{profile.summary}</p><p>I’m currently pursuing my B.E. in Information Technology at the International Institute of Information Technology, Pune. Across classwork, independent builds, and hackathons, I’ve found that I’m happiest turning ambiguous ideas into clear, usable software.</p><p>I value curiosity, steady iteration, and writing code that is understandable as well as functional. I’m now looking for an entry-level opportunity where I can learn from a strong team and contribute from day one.</p></article></Reveal>
      <Reveal delay={1}><article className="surface-card prose-card"><span className="eyebrow"><span className="eyebrow-dot" />At a glance</span><div className="about-highlights">
        <div className="highlight"><strong>9.33 / 10</strong><span>Current academic CGPA</span></div><div className="highlight"><strong>Full stack</strong><span>From UI to APIs and data</span></div><div className="highlight"><strong>AI curious</strong><span>ML, deep learning & LLMs</span></div><div className="highlight"><strong>Pune, India</strong><span>Open to the right opportunity</span></div>
      </div><div style={{ marginTop: 22 }}><a className="button button-primary" href="/Abhay_Golande_Resume_AI_Engineer.docx" download>Download résumé <ArrowDownRight size={16} /></a></div></article></Reveal>
      <Reveal><article className="surface-card pad-card"><h2>What I care about</h2><div className="chip-list"><span className="chip">Thoughtful user experiences</span><span className="chip">Clear communication</span><span className="chip">Team collaboration</span><span className="chip">Continuous learning</span><span className="chip">Attention to detail</span></div></article></Reveal>
      <Reveal delay={1}><article className="surface-card pad-card"><h2>Currently exploring</h2><p>Scroll-driven storytelling, accessible motion design, and the craft of making complex tools feel simple.</p><div className="chip-list"><span className="chip">GSAP</span><span className="chip">Design systems</span><span className="chip">Micro-interactions</span></div></article></Reveal>
      <Reveal><article className="surface-card pad-card"><h2>Education</h2><div className="education-list">{education.slice(0, 1).map((item) => <div className="education-item" key={item.degree}><strong>{item.degree}</strong><span>{item.school}</span><span>{item.detail}</span></div>)}</div></article></Reveal>
      <Reveal delay={1}><article className="surface-card pad-card"><h2>Certifications & learning</h2><ul>{certifications.map((item) => <li key={item}>{item}</li>)}</ul></article></Reveal>
    </div></section><div className="container"><CallToAction /></div></main>;
}

function Stack() {
  const icons = [Code2, Layers3, BriefcaseBusiness, Sparkles, Rocket, GraduationCap];
  return <main><PageHero eyebrow="Technology stack" title="The right tools for the right problem." description="A practical, growing toolkit across software engineering, web development, data, and AI. I’m always learning where each tool fits best." />
    <section className="content-section"><div className="container"><div className="skill-grid">
      {skillGroups.map((group, index) => { const Icon = icons[index % icons.length]; return <Reveal key={group.label} delay={(index % 3) + 1}><article className="surface-card skill-card"><h3><Icon size={19} />{group.label}</h3><div className="chip-list">{group.items.map((skill) => <span className="chip" key={skill}>{skill}</span>)}</div></article></Reveal>; })}
    </div><Reveal><section className="surface-card pad-card" style={{ marginTop: 18 }}><h2>How I approach a new tool</h2><p>I start with the fundamentals, build a small working example, then apply it in a project where I can learn from real constraints. My strongest areas today are JavaScript/React, Python, and building full-stack workflows.</p></section></Reveal></div></section><div className="container"><CallToAction /></div></main>;
}

function Experience() {
  return <main><PageHero eyebrow="Experience & learning" title="Designing live products at Landmark Techedge." description="My current internship brings together product thinking, responsive frontend development, and interactive web design across two distinct projects." />
    <section className="content-section"><div className="container content-grid">
      <div><Reveal><span className="eyebrow" style={{ marginBottom: 20 }}><span className="eyebrow-dot" />Experience timeline</span></Reveal><div className="timeline-wrap timeline">
        <Reveal><LandmarkFeature timeline /></Reveal>
        <Reveal><article className="surface-card timeline-card"><div className="timeline-head"><div><h3>Smart India Hackathon</h3><span className="timeline-company">Team project · Internship Application Platform</span></div><span className="date-pill">24-hour sprint</span></div><ul><li>Collaborated on a MERN-based internship platform with AI-assisted resume analysis and job matching.</li><li>Built JWT authentication and backend workflows, then tested against 100+ simulated user records.</li><li>Delivered a working prototype within the hackathon development sprint.</li></ul></article></Reveal>
        <Reveal delay={1}><article className="surface-card timeline-card"><div className="timeline-head"><div><h3>Independent engineering projects</h3><span className="timeline-company">Full-stack · AI · Frontend</span></div><span className="date-pill">Ongoing</span></div><ul><li>Developed a full-stack travel listing platform with authentication, reviews, and RESTful APIs.</li><li>Explored image-based ML classification and responsive, component-driven interfaces.</li></ul></article></Reveal>
        <Reveal delay={2}><article className="surface-card timeline-card"><div className="timeline-head"><div><h3>Continuous DSA practice</h3><span className="timeline-company">Problem solving · Fundamentals</span></div><span className="date-pill">Ongoing</span></div><ul><li>Consistently sharpening data structures and algorithms skills through LeetCode and GeeksforGeeks.</li><li>Building a strong base in OOP, operating systems, and computer networks.</li></ul></article></Reveal>
      </div></div>
      <div><Reveal><article className="surface-card pad-card"><h2><GraduationCap size={20} style={{ verticalAlign: 'middle', marginRight: 8, color: 'var(--brand-orange)' }} />Education</h2><div className="education-list">{education.map((item) => <div className="education-item" key={item.degree}><strong>{item.degree}</strong><span>{item.school}</span><span>{item.detail}</span></div>)}</div></article></Reveal>
        <Reveal delay={1}><article className="surface-card pad-card" style={{ marginTop: 16 }}><h2><Award size={19} style={{ verticalAlign: 'middle', marginRight: 8, color: 'var(--brand-orange)' }} />Highlights</h2><ul>{achievements.map((item) => <li key={item}>{item}</li>)}</ul></article></Reveal></div>
    </div></section><div className="container"><CallToAction /></div></main>;
}

function Projects() {
  return <main><PageHero eyebrow="Selected work" title="Digital products with interaction at the center." description="Featured client work at Landmark Techedge alongside independent full-stack, AI, and frontend projects. Project references are labeled clearly where a public build is not available." />
    <section className="content-section"><div className="container">
      <div className="project-grid">{projects.map((project, index) => <ProjectCard project={project} index={index} key={project.title} />)}</div>
      <div className="github-callout"><Code2 size={20} /><span>More experiments and code samples</span><a href={profile.github} target="_blank" rel="noreferrer">Visit GitHub profile <ExternalLink size={14} /></a></div>
    </div></section><div className="container"><CallToAction /></div></main>;
}

function Contact() {
  // Keep the form backend-free by preparing a message in the visitor's email client.
  const submitForm = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.get('name')}`);
    const body = encodeURIComponent(`Hi Abhay,\n\n${form.get('message')}\n\nFrom: ${form.get('name')} (${form.get('email')})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };
  return <main><PageHero eyebrow="Contact" title="Let’s build something meaningful." description="I’m actively exploring entry-level Software Engineer opportunities and would be glad to connect about a role, collaboration, or interesting idea." />
    <section className="content-section"><div className="container contact-layout">
      <Reveal><article className="surface-card contact-card"><span className="eyebrow"><span className="eyebrow-dot" />Reach out</span><h2 style={{ marginTop: 14 }}>I’m just a message away.</h2><p>Have an opportunity or a project in mind? Send a note and I’ll get back to you.</p><div className="contact-options">
        <a className="contact-option" href={`mailto:${profile.email}`}><span className="icon-box"><Mail size={18} /></span><span><small>Email</small><strong>{profile.email}</strong></span></a>
        <a className="contact-option" href={profile.linkedin} target="_blank" rel="noreferrer"><span className="icon-box"><BriefcaseBusiness size={18} /></span><span><small>LinkedIn</small><strong>Connect with me</strong></span><ExternalLink size={14} /></a>
        <div className="contact-option"><span className="icon-box"><MapPin size={18} /></span><span><small>Location</small><strong>{profile.location}</strong></span></div>
      </div></article></Reveal>
      <Reveal delay={1}><article className="surface-card contact-card"><h2>Send a message</h2><form className="contact-form" onSubmit={submitForm}>
        <div className="form-row"><div className="field"><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" required placeholder="Jane Smith" /></div><div className="field"><label htmlFor="email">Email address</label><input id="email" type="email" name="email" autoComplete="email" required placeholder="jane@example.com" /></div></div>
        <div className="field"><label htmlFor="message">What’s on your mind?</label><textarea id="message" name="message" required placeholder="Tell me a little about the opportunity or idea..." /></div>
        <button className="button button-primary" type="submit">Open email draft <Send size={15} /></button><p className="form-note">This opens your email app with the message ready to send.</p>
      </form></article></Reveal>
    </div></section><div className="container"><CallToAction /></div></main>;
}

function App() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('ag-theme') === 'light' ? 'light' : 'dark'; }
    catch { return 'dark'; }
  });
  useEffect(() => {
    document.documentElement.classList.toggle('light-theme', theme === 'light');
    try { localStorage.setItem('ag-theme', theme); } catch { /* Ignore unavailable storage. */ }
  }, [theme]);
  const toggleTheme = () => setTheme((current) => current === 'dark' ? 'light' : 'dark');

  // Vite serves this app at nested paths too, so each portfolio page can be opened directly.
  const currentPath = window.location.pathname;
  const pathname = currentPath.endsWith('/') ? currentPath.slice(0, -1) || '/' : currentPath;
  const page = pageInfo[pathname] ? pathname : '/';
  useEffect(() => {
    document.title = pageInfo[page][1];
    if (window.location.hash) document.querySelector(window.location.hash)?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [page]);
  const content = {
    '/': <Home />,
    '/about': <About />,
    '/stack': <Stack />,
    '/experience': <Experience />,
    '/projects': <Projects />,
    '/contact': <Contact />,
  }[page];
  return <div className="site-shell"><Header active={page} theme={theme} onThemeToggle={toggleTheme} />{content}<Footer /></div>;
}

export default App;
