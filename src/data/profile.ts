export const PROFILE = {
  name: 'Om Ugale',
  displayName: 'OM UGALE',
  title: 'Product Engineer | Software Developer | Cloud & GenAI Engineer',
  headline:
    'Engineering resilient enterprise backends, cloud-native distributed systems, and practical Generative AI applications.',
  intro:
    'Product Engineer at Tata Consultancy Services (TCS) working on enterprise banking and financial-services applications. Passionate about scalable backend architecture, AWS cloud engineering, and building production-focused RAG and LLM-driven systems.',
  organization: 'Tata Consultancy Services (TCS)',
  role: 'Product Engineer',
  avatarUrl: '/assets/om-ugale.png',
  links: {
    linkedin: 'https://www.linkedin.com/in/om-ugale-344b59249/',
    github: 'https://github.com/OmUgale3654',
    credlyAws: 'https://www.credly.com/badges/a6011d31-c10f-4f7e-8bdb-eea04111e0b1',
  },
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL as string | undefined,
  about: {
    summary: [
      'I am a Product Engineer at Tata Consultancy Services (TCS), contributing to mission-critical banking and financial-services applications. My day-to-day engineering work focuses on backend development, implementing core business logic, managing complex database operations, investigating and resolving defects, and delivering user stories reliably across production environments.',
      'Beyond enterprise banking systems, I design and build cloud-native architectures on AWS and distributed microservices using Java, Spring Boot, Python, FastAPI, Docker, and Kubernetes. I enjoy tackling system design challenges around transactional consistency, high-throughput data ingestion, and resilient fault isolation.',
      'In parallel, I build applied Generative AI and machine learning solutions leveraging Retrieval-Augmented Generation (RAG), LangChain, ChromaDB, LLM integration, Model Context Protocol (MCP), and automated browser testing with Playwright—focused on turning modern AI capabilities into dependable, real-world software.'
    ],
    pillars: [
      {
        title: 'Enterprise Banking Engineering',
        description:
          'Backend business logic, relational database operations, production defect analysis, and end-to-end user story delivery within regulated financial systems.',
      },
      {
        title: 'Cloud & Distributed Systems',
        description:
          'AWS Certified Solutions Architect (Associate) building event-driven serverless pipelines, Saga-orchestrated microservices, and containerized deployments.',
      },
      {
        title: 'Applied Generative AI & RAG',
        description:
          'Designing retrieval pipelines with LangChain and ChromaDB, integrating LLMs with MCP tooling, and validating AI workflows with deterministic testing.',
      },
    ],
  },
  experience: [
    {
      organization: 'Tata Consultancy Services (TCS)',
      role: 'Product Engineer',
      domain: 'Banking & Financial Services',
      summary:
        'Developing and maintaining enterprise banking applications in structured production environments.',
      responsibilities: [
        'Implementing backend engineering features and core financial business logic.',
        'Executing and optimizing database operations for transactional integrity.',
        'Debugging production issues, performing root-cause analysis, and resolving defects.',
        'Delivering and deploying user stories across enterprise banking workflows.',
      ],
      technologies: ['Java', 'Spring Boot', 'SQL', 'REST APIs', 'Git', 'CI/CD'],
    },
  ],
  education: [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'University of Mumbai',
      focus: 'Postgraduate studies in Computer Applications, software systems, and advanced computing.',
    },
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'Pillai College of Arts, Commerce & Science',
      focus: 'Undergraduate foundation in computer science, algorithms, databases, and software engineering.',
    },
  ],
};
