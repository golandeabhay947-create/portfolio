export const profile = {
  name: 'Abhay Golande',
  title: 'Full Stack Developer · IT Engineering Student',
  location: 'Pune, Maharashtra, India',
  email: 'golandeabhay947@gmail.com',
  phone: '+91 9699542552',
  linkedin: 'https://www.linkedin.com/in/abhay-golande-533899328/',
  github: 'https://github.com/golandeabhay947-create/golandeabhay947-create',
  summary: 'IT Engineering student and Full Stack Developer focused on polished, responsive web experiences, robust architecture, and modern full-stack development. Currently interning at Landmark Techedge across TRIO HMS and JBT Trader.'
};

export const skillGroups = [
  { label: 'Languages', items: ['Java', 'Python', 'JavaScript'] },
  { label: 'Frontend', items: ['React.js', 'Tailwind CSS', 'HTML5', 'CSS3', 'Responsive Design'] },
  { label: 'Backend & Data', items: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT Authentication', 'MongoDB', 'SQL', 'PostgreSQL (Basic)'] },
  { label: 'AI & GenAI', items: ['Machine Learning', 'Deep Learning', 'TensorFlow', 'Scikit-learn', 'Google Gemini API', 'Prompt Engineering', 'LLM Integration', 'NLP (Basics)'] },
  { label: 'Design & Motion', items: ['Figma', 'UI/UX Design', 'GSAP', 'Motion & Interaction'] },
  { label: 'Cloud & Delivery', items: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Git', 'GitHub', 'MVC Architecture'] },
  { label: 'Fundamentals', items: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'Operating Systems', 'Computer Networks'] },
];

export const projects = [
  {
    id: 'trio-hms',
    title: 'TRIO HMS',
    category: 'Full Stack',
    type: 'Featured · Healthcare Management',
    stack: 'Web UI · UI/UX · Responsive Design · Full Stack',
    href: 'https://trio-hns.vercel.app/',
    linkLabel: 'View product reference',
    image: '/assets/projects/trio-hms.svg',
    description: 'A comprehensive hospital management system for real-world healthcare workflows. Work includes interface design, responsive web development, telemetry components, usability refinements, and backend tasks with the Landmark Techedge team.',
    points: [
      'Designing UI/UX and developing responsive web interfaces for hospital operations.',
      'Refining frontend telemetry components for usability, bed tracking, and patient data.',
      'Contributing to selected backend development tasks as part of the project team.',
    ],
    featured: true,
    visual: 'trio',
  },
  {
    id: 'jbt-trader',
    title: 'JBT Trader',
    category: 'Frontend',
    type: 'Featured · Industrial Trading',
    stack: 'Web Design · UI/UX · Scroll Motion · Interactive UI',
    linkLabel: 'In progress',
    image: '/assets/projects/jbt-trader.svg',
    description: 'An animated digital experience for an industrial grease and trading brand, focused on memorable visual storytelling, dynamic viscosity calculators, and a polished B2B journey.',
    points: [
      'Designing and developing a fully animated, highly interactive customer portal.',
      'Implementing smooth scroll effects, interface animations, and custom transitions.',
      'Creating a distinctive digital brand presence for the JBT Trader brand.',
    ],
    featured: true,
    visual: 'jbt',
  },
  {
    id: 'wanderlust',
    title: 'WanderLust',
    category: 'Full Stack',
    type: 'Full-Stack · Travel Platform',
    stack: 'Node.js · Express.js · MongoDB · EJS · MVC',
    href: 'https://wanderlust-h1tp.onrender.com/',
    linkLabel: 'Live Web App',
    image: '/assets/projects/wanderlust.svg',
    description: 'A production full-stack travel listing and accommodation platform built around MVC architecture — featuring property listings, user authentication, review aggregation, and RESTful API design.',
    points: [
      'Handled the full request lifecycle from routing through database persistence.',
      'Implemented sign-up, login, logout, and session-based access control with cookies.',
      'Designed 5+ RESTful APIs, review summarization, and personalized destination recommendations.',
    ],
    featured: false,
  },
  {
    id: 'alzheimers-ml',
    title: "Early Detection of Alzheimer's Disease",
    category: 'AI & ML',
    type: 'Machine Learning · Computer Vision',
    stack: 'Python · Scikit-learn · TensorFlow · OpenCV',
    image: '/assets/projects/alzheimers-ml.svg',
    description: "An end-to-end machine learning pipeline for early-stage Alzheimer's disease prediction using MRI-based axial image dataset with 94.8% classification accuracy.",
    points: [
      'Applied image preprocessing, data augmentation, and feature engineering to improve model accuracy.',
      'Trained and evaluated CNN-based architectures and transfer learning classification models.',
      'Validated performance using accuracy, precision, recall, and confusion matrix metrics.',
    ],
    featured: false,
  },
  {
    id: 'sih-internship',
    title: 'Internship Application Platform',
    category: 'Full Stack',
    type: 'Smart India Hackathon · MERN',
    stack: 'MongoDB · Express.js · React.js · Node.js · JWT',
    image: '/assets/projects/sih-platform.svg',
    description: 'A MERN-based internship discovery and recruitment platform with AI-powered resume analysis, ATS matching score, and automated candidate workflows — built during SIH.',
    points: [
      'Engineered secure JWT authentication, role-based authorization, and backend workflows.',
      'Tested matching algorithms against 100+ simulated user profiles with instant ATS scoring.',
      'Delivered and pitched a working prototype within a 24-hour Smart India Hackathon development sprint.',
    ],
    featured: false,
  },
  {
    id: 'spotify-clone',
    title: 'Spotify UI Clone',
    category: 'Frontend',
    type: 'Frontend · Audio UI',
    stack: 'HTML5 · CSS3 · Modular Architecture',
    href: 'https://spotify-clone-livid-seven-21.vercel.app/#',
    linkLabel: 'Live Clone Demo',
    image: '/assets/projects/spotify-clone.svg',
    description: "A pixel-perfect recreation of Spotify's desktop web player with meticulous attention to layout hierarchy, responsive typography, and component-based CSS design.",
    points: [
      'Built 10+ reusable, modular UI components replicating Spotify design patterns.',
      'Used semantic HTML5 structure, custom scrollbars, and modern CSS layout techniques.',
    ],
    featured: false,
  },
  {
    id: 'simon-says',
    title: 'Simon Says Memory Game',
    category: 'Frontend',
    type: 'Browser Game · Arcade',
    stack: 'HTML5 · CSS3 · JavaScript (ES6+)',
    href: 'https://simon-says-game-six-gamma.vercel.app/',
    linkLabel: 'Play Live Game',
    image: '/assets/projects/simon-says.svg',
    description: 'An interactive browser memory game featuring dynamic algorithmic sequence generation, responsive touch/keyboard feedback, and progressive gameplay difficulty.',
    points: [
      'Built algorithmic sequence generation, input validation, and score tracking with zero dependencies.',
      'Implemented progressive levels and adaptive audio-visual timing curves based on player performance.',
    ],
    featured: false,
  },
];

export const education = [
  { school: 'International Institute of Information Technology, Pune (SPPU)', degree: 'B.E. Information Technology', detail: 'CGPA: 9.33/10 · Expected May 2027' },
  { school: 'Maharashtra State Board', degree: 'HSC (12th)', detail: '72% · 2023' },
  { school: 'Maharashtra State Board', degree: 'SSC (10th)', detail: '90.20% · 2020' },
];

export const certifications = ['Data Analytics Job Simulation — Deloitte (via Forage)', 'Data Structures & Algorithms — Apna College'];
export const achievements = ['Built a working prototype of the Internship Application Platform during Smart India Hackathon (SIH) within a 24-hour development sprint.', 'Actively sharpening Data Structures & Algorithms skills through consistent practice on LeetCode and GeeksforGeeks.'];
