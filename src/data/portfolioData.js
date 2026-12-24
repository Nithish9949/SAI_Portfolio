export const portfolioData = {
  personal: {
    fullName: 'Mangali Sai Nithish',
    shortName: 'Sai Nithish',
    initials: 'SN',
    subtitle: 'Aspiring Software Developer | Problem Solver | Cricket Enthusiast',
    statusBadge: 'Open to Software Engineering Roles',
    intro:
      'Final-year Information Technology student at BV Raju Institute of Technology with a strong foundation in Java, Python, and MySQL. Driven by structured problem-solving and hands-on engineering—translating complex logic into reliable, high-impact software.',
    profileImage: './images/profile.jpg',
    stadiumBackground: './images/stadium-bg.png',
    resumeUrl: './resume/Sai_Nithish_Resume.pdf',
    resumeFilename: 'Sai_Nithish_Resume.pdf',
    email: 'mangalisainithish@gmail.com',
    phone: '+91 9949223657',
    linkedin: 'https://www.linkedin.com/in/sai-nithish-mangali-809649336',
    github: 'https://github.com/Nithish9949', // Add your GitHub URL here when ready
    location: 'Hyderabad', // Optional: add c
    yearsOfExperience: 'I am A fresher', // Optional: add only when applicable
  },

  scoreboard: [
    { label: 'Current GPA', value: '70%', sub: 'B.Tech Information Tech', icon: 'GraduationCap' },
    { label: 'Projects', value: '01', sub: 'VideoRAG Multimodal AI', icon: 'Cpu' },
    { label: 'Core Skills', value: '04', sub: 'Python, Java, MySQL, OS ,AIML', icon: 'Code2' },
    { label: 'Certificates', value: '02', sub: 'IT Support & Tableau', icon: 'Award' },
  ],

  about: {
    paragraphs: [
      "I'm a final-year Information Technology student at BV Raju Institute of Technology with a solid foundation in Java, Python, and MySQL. I enjoy breaking down complex problems into clean, structured code through hands-on academic and personal projects.",
      'Cricket taught me how to stay composed under pressure, read patterns early, and play for the team. I bring that same mindset into software development—combining fast learning with project management, risk assessment, and dependable collaboration to deliver immediate value in an entry-level software engineering role.',
    ],
    tags: [
      'Structured Problem-Solving',
      'Team Collaboration',
      'Project Management',
      'Risk Assessment',
    ],
    highlights: [
      {
        title: 'Engineering Objective',
        description:
          'Seeking an entry-level software engineering opportunity to contribute fresh perspectives and grow alongside an innovative team.',
        icon: 'Target',
        accent: 'emerald',
      },
      {
        title: 'On-Field Leadership',
        description:
          'Strengths in collaboration, project coordination, and risk assessment translate directly from the pitch to engineering sprints.',
        icon: 'Users',
        accent: 'sky',
      },
    ],
  },

  education: [
    {
      level: 'Undergraduate Degree',
      degree: 'Bachelor of Technology in Information Technology',
      institution: 'BV Raju Institute of Technology',
      period: '08/2023 – Present',
      status: 'Final Year',
      scoreLabel: 'GPA Score',
      scoreValue: '6.90',
      scoreNote: 'Cumulative GPA',
    },
  ],

  // All 6 requested categories are supported; empty categories auto-hide until populated.
  skillCategories: [
    {
      category: 'Programming Languages',
      items: [
        {
          name: 'Python',
          role: 'Opening Batter · Core Language',
          icon: 'Terminal',
          detail: 'Primary language for scripting, problem-solving, and AI/RAG pipelines.',
        },
        {
          name: 'Java',
          role: 'Top-Order Anchor · Core Language',
          icon: 'Coffee',
          detail: 'Object-oriented design, structured logic, and foundational software engineering.',
        },
      ],
    },
    {
      category: 'Frontend Development',
      items: [],
    },
    {
      category: 'Backend Development',
      items: [],
    },
    {
      category: 'Databases',
      items: [
        {
          name: 'MySQL',
          role: 'Wicketkeeper · Relational Data',
          icon: 'Database',
          detail: 'Relational schema modeling, structured querying, and data persistence.',
        },
      ],
    },
    {
      category: 'Developer Tools',
      items: [
        {
          name: 'Tableau',
          role: 'Match Analyst · Certified',
          icon: 'BarChart3',
          detail: 'Infosys Springboard certified: dashboards, charts, and visual data analysis.',
        },
        {
          name: 'RAG',
          role: 'Retrieval Engine · AI Applications',
          icon: 'Eye',
          detail: 'Retrieval-Augmented Generation pipelines that ground AI responses in relevant external context.',
        },
        {
          name: 'LangGraph Agents',
          role: 'Agent Workflow · AI Systems',
          icon: 'Code2',
          detail: 'Graph-based agent workflows for structured, stateful, and controllable AI task execution.',
        },
      ],
    },
    {
      category: 'Core Computer Science Concepts',
      items: [
        {
          name: 'Object-Oriented Programming',
          role: 'Code Architect · Software Core',
          icon: 'Cpu',
          detail: 'Encapsulation, inheritance, polymorphism, abstraction, and maintainable class design.',
        },
      ],
    },
  ],

  projects: [
    {
      id: 'videorag',
      badge: 'FLAGSHIP INNINGS · MULTIMODAL AI',
      title: 'VideoRAG: A Multimodal Retrieval-Augmented System for Intelligent Video Search',
      summary:
        'A Multimodal RAG (Retrieval-Augmented Generation) pipeline enabling semantic search within video content—moving beyond surface-level metadata like titles and tags.',
      technologies: ['Python', 'OpenAI Whisper', 'OpenAI CLIP', 'Multimodal RAG'],
      features: [
        'Built a Multimodal RAG pipeline to enable deep semantic search directly inside video content rather than relying on titles or tags.',
        "Integrated OpenAI's Whisper for high-accuracy speech-to-text transcription and OpenAI's CLIP for visual feature extraction, letting users query videos by both dialogue and visual context.",
        'Developed a hybrid retrieval system fusing spoken and visual signals into a weighted scoring strategy for precise timestamp alignment on natural language queries.',
      ],
      pipeline: [
        { step: '01 · Speech Signal', title: 'Whisper Transcription', desc: 'Extracts time-coded dialogue from video audio streams.' },
        { step: '02 · Visual Signal', title: 'CLIP Feature Extraction', desc: 'Encodes frame-level visual context into semantic embeddings.' },
        { step: '03 · Fusion Engine', title: 'Weighted Hybrid Scoring', desc: 'Combines spoken and visual similarity scores for balanced retrieval.' },
        { step: '04 · Match Result', title: 'Timestamp Alignment', desc: 'Returns exact video moments matching natural language queries.' },
      ],
      github: '', // Add GitHub repository URL here
      liveDemo: '', // Add live demo URL here if hosted
    },
  ],

  // Automatically hidden in UI when empty. Add objects with { role, organization, period, points: [] } to display.
  experience: [],

  achievements: [
    {
      tag: 'Certified',
      title: 'Data Visualization with Tableau',
      issuer: 'Infosys Springboard',
      description:
        'Completed a certified course gaining hands-on experience in data visualization, interactive dashboards, charts, and analytical storytelling using Tableau.',
      icon: 'BarChart3',
      accent: 'emerald',
    },
    {
      tag: 'Certified',
      title: 'IT Support Certificate',
      issuer: 'Information Technology Foundations',
      description:
        'Earned formal certification in IT support fundamentals, strengthening practical troubleshooting, systems awareness, and operational reliability.',
      icon: 'ShieldCheck',
      accent: 'sky',
    },
    {
      tag: 'Core Strength',
      title: 'Collaboration & Management',
      issuer: 'Team Execution & Delivery',
      description:
        'Proficient in Project Management, Team Collaboration, and Risk Assessment—bringing calm decision-making and accountability to group engineering efforts.',
      icon: 'Trophy',
      accent: 'amber',
    },
  ],
};
