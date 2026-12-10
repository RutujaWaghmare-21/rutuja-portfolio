// ===== CENTRAL PORTFOLIO DATA =====
// Edit any field here; the entire UI updates automatically.

export const personal = {
  name: 'Rutuja Waghmare',
  shortName: 'Rutuja W.',
  roleBadge: 'B.Tech CSE ’27 · Open to SWE & AI Roles',
  title: 'Aspiring Software Engineer | Data Science & AI Enthusiast',
  headline: 'Building technology. Solving problems. Creating impact.',
  intro:
    "I'm Rutuja Waghmare, a Computer Science undergraduate graduating in 2027, focused on Software Engineering, Data Science, and Artificial Intelligence. I transform complex ideas into practical, resilient systems—from offline-first retail operating software to explainable machine learning models.",
  email: 'rutuja.waghmare121@gmail.com',
  location: 'Maharashtra, India',
  availability: 'Available for Internships & Hackathon Collaborations',
  resume: '/resume/Rutuja_Waghmare_Resume.pdf',
  about: [
    "I'm a B.Tech Computer Science and Engineering student at Deogiri Institute of Engineering and Management Studies. My work sits at the intersection of full-stack software engineering, data science, and applied AI—grounded in a strong appreciation for mathematics and algorithmic problem-solving.",
    "I learn by shipping end-to-end systems. My projects span an AI sustainability recommender, an offline-capable cognitive care platform for dementia patients, a resilient retail OS for local merchants, and an explainable student-risk prediction engine.",
    "Outside coursework, I compete in algorithmic programming (Global Rank 986 in TCS CodeVita Season 13) and build under tight deadlines at national hackathons, including reaching the WitchHunt 2026 Grand Finale in Bengaluru."
  ],
  highlights: [
    { label: 'Global Competitive Rank', value: '#986', sub: 'TCS CodeVita S13' },
    { label: 'National Hackathon', value: 'Top 40', sub: 'WitchHunt ’26 Finalist' },
    { label: 'End-to-End Systems', value: '4+', sub: 'AI & Offline-First Apps' }
  ]
}

export const socials = {
  linkedin: 'https://www.linkedin.com/in/rutuja-waghmare-193134314/',
  github: 'https://github.com/RutujaWaghmare-21'
}

export const education = {
  school: 'Deogiri Institute of Engineering and Management Studies',
  degree: 'B.Tech in Computer Science and Engineering',
  graduation: 'Expected 2027',
  cgpa: '8.03',
  focus: ['Data Structures & Algorithms', 'Machine Learning', 'Database Systems', 'Web Engineering']
}

export const skills = [
  {
    num: '1',
    icon: 'code',
    group: 'Languages',
    items: ['Python', 'Java', 'JavaScript', 'SQL']
  },
  {
    num: '2',
    icon: 'layout',
    group: 'Frontend Engineering',
    items: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap']
  },
  {
    num: '3',
    icon: 'server',
    group: 'Backend & APIs',
    items: ['Node.js', 'Express.js', 'Flask', 'REST APIs']
  },
  {
    num: '4',
    icon: 'database',
    group: 'Databases & Offline Sync',
    items: ['PostgreSQL', 'MongoDB', 'Supabase', 'Prisma', 'IndexedDB']
  },
  {
    num: '5',
    icon: 'brain',
    group: 'Data Science & AI',
    items: ['Machine Learning', 'Random Forest', 'SHAP (XAI)', 'Groq LLM', 'Pandas', 'NumPy', 'Power BI']
  },
  {
    num: '6',
    icon: 'wrench',
    group: 'Developer Tooling',
    items: ['Git', 'GitHub', 'VS Code', 'Vite']
  }
]

export const experience = [
  {
    title: 'Infosys Springboard Virtual Internship 6.0 (AI)',
    org: 'Infosys Springboard',
    type: 'Virtual Internship',
    date: 'Dec 2025 – Mar 2026',
    status: 'Completed',
    description:
      'Engineered applied machine learning pipelines, data preprocessing workflows, and model evaluation benchmarks as part of the Infosys Springboard 6.0 Artificial Intelligence internship track.',
    tags: ['Artificial Intelligence', 'Python', 'Applied ML'],
    link: ''
  },
  {
    title: 'McKinsey Forward Program 2026',
    org: 'McKinsey & Company',
    type: 'Leadership & Problem-Solving Program',
    date: 'Issued Jun 23, 2026',
    status: 'Completed',
    description:
      'Completed McKinsey’s structured capability-building program focused on structured problem-solving, analytical communication, adaptability, and digital leadership.',
    tags: ['Structured Problem Solving', 'Communication', 'Digital Strategy'],
    link: ''
  }
]

export const projects = [
  {
    id: 'ecopack-ai',
    title: 'EcoPackAI',
    category: 'AI',
    year: '2026',
    tagline: 'AI-powered sustainable packaging recommendation & carbon analytics engine.',
    problem:
      'E-commerce and retail businesses routinely over-package goods and select high-emission materials without visibility into unit cost or carbon trade-offs.',
    solution:
      'Built an ML-driven recommendation pipeline paired with a Power BI telemetry dashboard that scores packaging alternatives across cost, durability, and CO₂ footprint.',
    features: [
      'Intelligent packaging material recommendations',
      'Over-packaging & dimensional waste detection',
      'Unit cost savings & CO₂ reduction simulation',
      'Interactive sustainability scoring & Power BI insights'
    ],
    stack: ['Python', 'Flask', 'Machine Learning', 'HTML', 'Bootstrap', 'Power BI'],
    theme: 'emerald',
    image: '/projects/ecopack-ai.webp',
    github: 'https://github.com/RutujaWaghmare-21/Ecopack-Ai-Optimizer',
    demo: 'https://ecopack-ai-optimizer.onrender.com'
  },
  {
    id: 'suraksha-sphere',
    title: 'SurakshaSphere',
    category: 'Web',
    year: '2026',
    tagline: 'AI-powered personal safety and emergency response application.',
    problem:
      'People need quick, accessible ways to request help and use safety tools when they feel at risk.',
    solution:
      'Built a React-based safety prototype combining SOS workflows, browser-based location and sensor features, camera object detection, and emergency-contact tools. The SOS flow prepares a message for the user to send; it does not deliver messages automatically.',
    features: [
      'Emergency SOS interface with pre-filled message and location link',
      'GPS map view with demo danger zones and safe-zone geofencing',
      'TensorFlow.js and COCO-SSD browser-based object detection',
      'Voice-triggered SOS, shake detection, and simulated fake-call interface'
    ],
    stack: ['React 19', 'JavaScript', 'Vite', 'Tailwind CSS', 'TensorFlow.js', 'COCO-SSD', 'Leaflet', 'Browser APIs'],
    theme: 'sky',
    image: '/projects/suraksha-sphere.svg',
    github: 'https://github.com/RutujaWaghmare-21/SurakshaSphere',
    demo: 'https://suraksha-sphere.vercel.app/'
  },
  {
    id: 'cognicare',
    title: 'CogniCare',
    category: 'Web',
    year: '2026',
    tagline: 'Offline-capable cognitive gaming and memory assistance platform for dementia care.',
    problem:
      'Elderly dementia patients need consistent, adaptive cognitive stimulation that works reliably without uninterrupted internet while giving caregivers actionable progress visibility.',
    solution:
      'Engineered an offline-first web platform backed by IndexedDB local persistence and Supabase sync, featuring multilingual memory exercises and a caregiver monitoring console.',
    features: [
      'Adaptive cognitive & memory recall exercises',
      'Offline-first architecture with IndexedDB synchronization',
      'Multilingual accessibility for regional elder care',
      'Real-time caregiver analytics & progress dashboard'
    ],
    stack: ['React', 'Flask', 'Supabase', 'IndexedDB', 'AI'],
    theme: 'indigo',
    image: '/projects/cognicare.webp',
    github: 'https://github.com/RutujaWaghmare-21/CogniCare',
    demo: ''
  },
  {
    id: 'dukivo',
    title: 'Dukivo',
    category: 'Web',
    year: '2026',
    tagline: 'Smart offline-first retail operating system for local neighborhood shops.',
    problem:
      'Local merchants struggle with fragmented paper ledgers, informal customer credit (Udhaar), and unreliable internet connections that stall cloud-only POS tools.',
    solution:
      'Created a fast, offline-resilient retail OS uniting instant billing, inventory tracking, automated Udhaar ledger management, and margin analytics.',
    features: [
      'Zero-latency offline-first POS billing workflows',
      'Automated Udhaar (customer credit) tracking & reminders',
      'Real-time stock alerts & SKU inventory control',
      'Daily profit, expense, and margin analytics'
    ],
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Express', 'PostgreSQL', 'Prisma'],
    theme: 'amber',
    image: '/projects/dukivo.webp',
    github: '',
    demo: ''
  },
  {
    id: 'eduguardian-pro',
    title: 'EduGuardian Pro',
    category: 'AI',
    year: '2026',
    tagline: 'Explainable AI student-risk early warning & personalized academic intervention system.',
    problem:
      'Academic institutions often identify at-risk students too late—and black-box risk scores fail to tell educators why a student is struggling or how to intervene.',
    solution:
      'Combined a Random Forest risk classifier with SHAP feature attribution and Groq LLM synthesis to generate transparent, human-readable intervention plans.',
    features: [
      'Early student dropout & performance risk prediction',
      'SHAP-powered explainable AI factor breakdowns',
      'Groq LLM-generated personalized academic guidance',
      'Educator dashboard for targeted early intervention'
    ],
    stack: ['Python', 'Machine Learning', 'Random Forest', 'SHAP', 'Groq LLM'],
    theme: 'sky',
    image: '/projects/eduguardian-pro.webp',
    github: 'https://github.com/RutujaWaghmare-21/EduGuardian_Pro',
    demo: ''
  }
]

export const achievements = [
  {
    metric: '986',
    prefix: 'Rank #',
    label: 'TCS CodeVita Season 13',
    badge: 'Global Top 1,000',
    detail:
      'Ranked 986 globally among hundreds of thousands of competitive programmers in TCS’s flagship algorithmic coding competition.'
  },
  {
    metric: 'Top 40',
    prefix: '',
    label: 'WitchHunt 2026 by HackCulture',
    badge: 'National Grand Finalist',
    detail:
      'Selected for the Grand Finale in Bengaluru out of 1,250+ teams and 6,100+ participants nationwide with Team Agile Innovators.'
  },
  {
    metric: 'Top 10',
    prefix: '',
    label: 'NxtGenSec VibeAThon 6.0',
    badge: 'Noticeable Excellent Submission',
    detail:
      'Recognised among the Top 10 teams out of 2,000+ registrations for engineering execution and innovation with Team Agile Innovators.'
  }
]

export const certificates = [
  {
    name: 'Infosys Springboard Virtual Internship 6.0 (AI)',
    issuer: 'Infosys Springboard',
    date: 'Dec 2025 – Mar 2026',
    credentialId: '',
    skills: ['Applied Machine Learning', 'Python', 'AI Workflows'],
    image: '/certs/infosys-ai-cert.webp',
    url: ''
  },
  {
    name: 'McKinsey Forward Program 2026',
    issuer: 'McKinsey & Company',
    date: 'Issued Jun 23, 2026',
    credentialId: '',
    skills: ['Structured Problem Solving', 'Adaptability', 'Digital Leadership'],
    image: '/certs/mckinsey-forward-cert.webp',
    url: 'https://www.credly.com/badges/d9b2f52e-7f8e-46a9-87b8-7222a7f38a63/public_url'
  }
]
