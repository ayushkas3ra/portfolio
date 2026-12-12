export const portfolio = {
  profile: {
    name: 'Ayush Kasera',
    title: 'Full-stack & AI Developer',
    introduction:
      'Building software, exploring AI, and turning ideas into reality.',
    image: '/profile-picture.webp',
    imageAlt: 'Portrait of the portfolio owner, photographed from behind',
    availability: {
      visible: true,
      text: 'Open to opportunities',
    },
  },
  resumeUrl:
    'https://docs.google.com/document/d/1_yD4ClHAMmV_9ndsfjtEFL7lT9UFWbQsWe6ikSHDIuY/edit?tab=t.0#heading=h.1xisp1lkgxy',
  projects: {
    heading: 'Featured projects',
    items: [
      {
        name: 'IBDB',
        description: 'Full stack book library with AI chatbot support.',
        technologies: [
          'Javascript',
          'Reactjs',
          'Python',
          'Django',
          'Groq LLM',
          'PostgreSQL',
        ],
        status: 'completed',
        repositoryUrl: 'https://github.com/ayushkas3ra/IBDB',
        demoUrl: 'https://ibdb-ayush.vercel.app/',
      },
      {
        name: 'ChatPersona',
        description:
          'AI chatbot that learns conversation styles from imported chat history.',
        technologies: [
          'Javascript',
          'ReactJS',
          'Python',
          'Django',
          'Sqlite',
          'Ollama',
        ],
        status: 'In development',
        repositoryUrl: 'https://github.com/ayushkas3ra/chatpersona',
        demoUrl: null,
      },
      // {
      //   name: 'Countdown to Secret Wars',
      //   description: 'A cinematic countdown experience for marvel fans',
      //   technologies: ['React', 'Javascript', 'CSS'],
      //   status: 'In development',
      //   repositoryUrl: 'https://github.com/ayushkas3ra/countdowntosecretwars',
      //   demoUrl: null,
      // },
    ],
  },
  freelance: {
    heading: 'Freelance experience',
    items: [
      {
        name: 'FlyingAVA',
        description:
          'A performance-focused corporate website built with Next.js, featuring five responsive pages and comprehensive SEO infrastructure.',
        clientIndustry: 'Engineering & Technology',
        technologies: ['Next.js', 'TypeScript', 'React', 'GitHub Actions'],
        status: 'Delivered and maintaining',
        demoUrl: 'https://www.flyingava.com',
        demoLabel: 'Live website',
        repositoryVisibility: 'private',
      },
    ],
  },
  workExperience: {
    heading: 'Work experience',
    items: [
      {
        role: 'Web Developer Intern',
        organization: 'InternCircle',
        period: 'Nov 2026 – Dec 2026',
        type: 'Internship',
      },
    ],
  },
  skills: {
    heading: 'Technical skills',
    groups: [
      {
        category: 'Frontend',
        items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js'],
      },
      {
        category: 'Backend',
        items: ['Python', 'Django', 'Django REST Framework'],
      },
      {
        category: 'Databases',
        items: ['MySQL', 'PostgreSQL', 'SQLite', 'ChromaDB'],
      },
      {
        category: 'AI & LLM',
        items: ['Ollama', 'Embeddings', 'Semantic Search'],
      },
      {
        category: 'Testing',
        items: ['Django Testing', 'Vitest'],
      },
      {
        category: 'Developer Tools',
        items: ['Git', 'GitHub', 'Vite', 'Vercel', 'Postman'],
      },
      {
        category: 'AI-assisted Development',
        items: ['OpenCode', 'GitHub Copilot'],
      },
    ],
  },
  education: {
    heading: 'Education',
    items: [
      {
        degree: 'Bachelor of Technology (B.Tech)',
        major: 'Computer Science and Engineering',
        university:
          'Dr. A.P.J. Abdul Kalam Technical University, Lucknow',
        graduationYear: '2026',
      },
    ],
  },
  currentlyBuilding: {
    heading: 'Currently building',
    items: [
      {
        name: 'ChatPersona',
        status: 'In development',
        description:
          'AI-powered conversational personas using semantic retrieval and persistent memory.',
      },
      {
        name: 'Countdown to Secret Wars',
        status: 'Preparing for launch',
        description: 'A cinematic countdown website for Avengers: Secret Wars.',
      },
    ],
  },
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/ayushkas3ra', icon: 'github' },
    { label: 'X', href: 'https://x.com/ayushkas3ra', icon: 'x' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/ayushkas3ra/',
      icon: 'linkedin',
    },
  ],
  contact: {
    heading: 'Get in touch',
    email: 'ayushkasera710@gmail.com',
  },
  footer: {
    note: 'Thanks for stopping by.',
    lastUpdated: '2026-12-12',
  },
}
