export const personal = {
  name: 'Chhitiz Srivastava',
  title: 'Software Developer',
  tagline: 'Google Student Ambassador · Hackathon Winner · AI/ML Enthusiast',
  email: 'chhitizsrivastava51@gmail.com',
  phone: '+91-9026814418',
  location: 'Prayagraj, Uttar Pradesh, India',
  github: 'https://github.com/chhitizsrivastava51-beep',
  linkedin: 'https://www.linkedin.com/in/chhitiz-srivastava-6a4540191',
  summary:
    'Computer Science undergraduate at AKTU (CGPA 7.96/10) with a strong foundation in Data Structures & Algorithms, OOP, DBMS, and Operating Systems. Techkriti IIT Kanpur Hackathon winner with hands-on experience building AI/ML-driven applications, real-time geolocation systems, and navigation tools. Active Google Student Ambassador leading technical workshops and community initiatives.',
};

export const education = [
  {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Shambhunath Institute of Engineering & Technology, AKTU',
    period: 'Jan 2023 – Dec 2027',
    detail: 'CGPA: 7.96 / 10',
    location: 'Prayagraj, Uttar Pradesh',
    coursework: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
  {
    degree: 'Intermediate (PCM)',
    institution: 'Pt. R.C. Mishra Memorial Public School (CBSE)',
    period: 'Jan 2018 – Dec 2022',
    detail: 'PCM: 75% | High School: 88%',
    location: 'Prayagraj, Uttar Pradesh',
    coursework: [],
  },
];

export const skills = [
  {
    category: 'Languages',
    icon: 'Code2',
    items: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'SQL', 'C#'],
  },
  {
    category: 'Web & Frameworks',
    icon: 'Globe',
    items: ['HTML', 'CSS', 'REST APIs', 'Laravel', 'WordPress'],
  },
  {
    category: 'Cloud & Databases',
    icon: 'Database',
    items: ['MySQL', 'Firebase', 'Oracle Cloud (OCI)', 'Oracle AI Vector Search'],
  },
  {
    category: 'AI & Data Science',
    icon: 'Brain',
    items: ['Machine Learning', 'Generative AI', 'OpenAI API', 'Pandas', 'NumPy', 'Data Analysis', 'Geopy'],
  },
  {
    category: 'Tools & Platforms',
    icon: 'Wrench',
    items: ['Git', 'GitHub', 'VS Code', 'Google Colab'],
  },
];

export const projects = [
  {
    id: 1,
    title: 'AI SkillSense',
    subtitle: 'AI-Powered Skill Assessment Platform',
    description:
      'An intelligent platform that evaluates user skill profiles against target job roles and generates personalized improvement recommendations using NLP-based scoring via the OpenAI API.',
    tech: ['Python', 'Machine Learning', 'OpenAI API', 'NLP'],
    github: 'https://github.com/chhitizsrivastava51-beep',
    demo: null,
    highlight: true,
    category: 'AI/ML',
    icon: '🧠',
  },
  {
    id: 2,
    title: 'Campus Navigation App',
    subtitle: 'Techkriti IIT Kanpur — Hackathon Winner',
    description:
      'Real-time navigation application helping visitors locate buildings, events, and facilities across the IIT Kanpur campus. Implements shortest-path routing and live coordinate tracking via Geopy-based REST APIs.',
    tech: ['Python', 'REST APIs', 'Geopy', 'Route Optimization'],
    github: 'https://github.com/chhitizsrivastava51-beep',
    demo: null,
    highlight: true,
    category: 'Full Stack',
    icon: '🗺️',
  },
  {
    id: 3,
    title: 'Quest-App',
    subtitle: 'Gamified Self-Growth Platform',
    description:
      'An all-in-one habit-building platform combining AI-generated growth quests with proof-based completion (image/video check-ins) to help users build sustainable routines across career, fitness, and well-being.',
    tech: ['Python', 'AI', 'REST APIs', 'Gamification'],
    github: 'https://github.com/chhitizsrivastava51-beep',
    demo: null,
    highlight: false,
    category: 'AI/ML',
    icon: '⚡',
  },
  {
    id: 4,
    title: 'Text-to-Image Generator',
    subtitle: 'Offline AI Image Synthesis',
    description:
      'An offline text-to-image generator that transforms text prompts into photorealistic images using the Realistic Vision Model — without relying on a paid API.',
    tech: ['Python', 'Realistic Vision Model', 'AI', 'Generative AI'],
    github: 'https://github.com/chhitizsrivastava51-beep',
    demo: null,
    highlight: false,
    category: 'AI/ML',
    icon: '🎨',
  },
];

export const experience = [
  {
    role: 'Google Student Ambassador',
    org: 'Google for Developers — Student Community Program',
    period: 'Apr 2026 – Present',
    location: 'Prayagraj, India',
    type: 'current',
    points: [
      'Represented Google developer technologies (Cloud, AI/ML, productivity tools) within the campus community, driving adoption among 100+ students.',
      'Designed and delivered technical workshops on AI tools and cloud computing fundamentals.',
      'Planned awareness campaigns and engagement programs, increasing student participation in technology-focused initiatives.',
    ],
    metric: '100+ students impacted',
  },
  {
    role: 'Student Representative',
    org: 'TRYST — Indian Institute of Technology (IIT) Delhi',
    period: 'Feb 2026 – Present',
    location: 'Delhi, India',
    type: 'current',
    points: [
      "Represented home institution at IIT Delhi's flagship technical fest.",
      'Coordinated participation logistics and liaised with the organizing committee.',
    ],
    metric: 'IIT Delhi TRYST',
  },
];

export const achievements = [
  {
    title: 'Techkriti Hackathon Winner',
    org: 'IIT Kanpur',
    year: 'Mar 2026',
    icon: '🏆',
    highlight: true,
  },
  {
    title: 'Oracle AI Vector Search Certified Professional',
    org: 'Oracle',
    year: '2025',
    icon: '☁️',
    highlight: true,
  },
  {
    title: 'OCI 2025 Certified',
    org: 'Oracle Cloud Infrastructure',
    year: '2025',
    icon: '🔷',
    highlight: false,
  },
  {
    title: 'NPTEL — Design and Analysis of Algorithms',
    org: 'IIT (NPTEL)',
    year: '2026',
    icon: '📘',
    highlight: false,
  },
  {
    title: 'TCS CodeVita — Top 2.5K Global Rank',
    org: 'Tata Consultancy Services',
    year: '2024',
    icon: '💻',
    highlight: true,
  },
  {
    title: 'Naukri Campus Young Turks — Round 1',
    org: 'Naukri.com',
    year: '2025',
    icon: '🚀',
    highlight: false,
  },
  {
    title: 'Generative AI Workshop',
    org: 'Digital India Programme',
    year: '2024',
    icon: '🤖',
    highlight: false,
  },
  {
    title: 'Front-End Dev & Data Analysis Certifications',
    org: 'Kodacy / Newton / freeCodeCamp',
    year: '2024',
    icon: '📜',
    highlight: false,
  },
];

export const leadership = [
  {
    role: 'Campus Ambassador',
    org: 'eDC (IIT Delhi)',
    detail: 'Entrepreneurship Development Cell',
    icon: '🏛️',
  },
  {
    role: 'Campus Ambassador',
    org: 'First500days',
    detail: 'Career growth platform',
    icon: '📈',
  },
  {
    role: 'Campus Ambassador',
    org: '1Stop.ai',
    detail: 'AI learning platform',
    icon: '🤖',
  },
  {
    role: 'Campus Ambassador',
    org: 'LetsUpgrade',
    detail: 'Tech upskilling platform',
    icon: '⬆️',
  },
  {
    role: 'Logistics Team — TEDxSIET',
    org: 'TEDx Volunteer',
    detail: 'Event coordination and execution',
    icon: '🎙️',
  },
  {
    role: 'Publicity Coordinator',
    org: 'NEXGEN Personality Development Club',
    detail: 'Community building and outreach',
    icon: '🌟',
  },
];

export const stats = [
  { label: 'Students Impacted', value: 100, suffix: '+' },
  { label: 'Projects Built', value: 4, suffix: '+' },
  { label: 'Certifications', value: 8, suffix: '+' },
  { label: 'CGPA', value: 7.96, suffix: '', decimals: 2 },
];
