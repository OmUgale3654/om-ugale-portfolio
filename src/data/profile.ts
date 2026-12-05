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
  location: 'Kamothe, Panvel, Navi Mumbai, Maharashtra',
  phone: '9322073139',
  resumeEmail: 'omugale81@gmail.com',
  avatarUrl: '/assets/om-ugale.png',
  links: {
    linkedin: 'https://www.linkedin.com/in/om-ugale-344b59249/',
    github: 'https://github.com/OmUgale3654',
    credlyAws: 'https://www.credly.com/badges/a6011d31-c10f-4f7e-8bdb-eea04111e0b1',
    whatsapp: 'https://wa.me/919322073139?s=t',
    resumePdf: '/Om_Ugale_Resume.pdf',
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
      role: 'Full-Stack Java / Cloud Software Engineer',
      period: '17/09/2025 – Present',
      badge: '17/09/2025 – Present · Banking & Financial Services',
      summary:
        'Developing cloud-native Java / Spring Boot microservices and secure REST APIs for an enterprise banking platform.',
      responsibilities: [
        'Develop Java 17 / Spring Boot microservices for an enterprise banking platform using Spring Data JPA and Spring Security, with ACID-compliant transaction handling.',
        'Build secure, versioned REST APIs consumed by Angular and Vue.js frontends, improving client-facing workflow reliability.',
        'Containerize services with Docker and deploy to Kubernetes and AWS ECS, removing environment drift between dev, test and production.',
        'Automate build, test and release with Jenkins CI/CD; provision and run services on AWS (EC2, S3, RDS PostgreSQL, Lambda).',
        'Tune PostgreSQL schemas, indexes and queries to keep API latency low under load.',
      ],
      technologies: [
        'Java 17',
        'Spring Boot',
        'Spring Data JPA',
        'Spring Security',
        'REST APIs',
        'Angular',
        'Vue.js',
        'Docker',
        'Kubernetes',
        'AWS (EC2, S3, RDS, ECS, Lambda)',
        'Jenkins CI/CD',
        'PostgreSQL',
      ],
    },
    {
      organization: 'S2O Solutions Pvt. Ltd., Pune',
      role: 'Java & Cloud Developer Intern',
      period: '13/03/2025 – 08/09/2025',
      badge: '13/03/2025 – 08/09/2025 · Internship',
      summary:
        'Built cloud-native Spring Boot microservices and automated containerized AWS deployments in an Agile squad.',
      responsibilities: [
        'Built Spring Boot microservices and REST APIs backed by PostgreSQL, with JavaScript/HTML/CSS frontends, as part of an Agile squad.',
        'Wrote multi-stage Dockerfiles and configured Kubernetes pods, services and ingress for service deployment.',
        'Automated deployments to AWS (EC2, S3) with Jenkins pipelines and Terraform scripts, reducing manual release steps.',
        'Raised code quality with JUnit/Mockito unit and integration tests; documented endpoints with Swagger/OpenAPI.',
      ],
      technologies: [
        'Java',
        'Spring Boot',
        'REST APIs',
        'PostgreSQL',
        'Docker',
        'Kubernetes',
        'AWS',
        'Jenkins',
        'Terraform',
        'JUnit / Mockito',
        'Swagger / OpenAPI',
      ],
    },
    {
      organization: 'KS Softech Pvt. Ltd.',
      role: 'Software Developer Intern (Full-Stack & Mobile)',
      period: '15/11/2024 – 15/02/2025',
      badge: '15/11/2024 – 15/02/2025 · Internship',
      summary:
        'Developed responsive full-stack web and mobile interfaces integrated with relational databases and AWS S3.',
      responsibilities: [
        'Developed responsive web interfaces with JavaScript, HTML5, CSS3 and component frameworks, alongside mobile clients.',
        'Integrated REST services with PostgreSQL and MySQL; configured AWS S3 for secure media and document storage.',
        'Delivered sprint work on schedule through daily stand-ups, code reviews and Git branching workflows.',
      ],
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'REST APIs', 'PostgreSQL', 'MySQL', 'AWS S3', 'Git'],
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
  resumePdfData: {
    summary:
      'Java and Spring Boot developer building secure, cloud-native microservices on AWS, with hands-on Docker, Kubernetes and Jenkins CI/CD experience. AWS Certified Solutions Architect and Claude Certified Developer (Foundations), able to integrate LLM-powered features into production backends. Currently building enterprise banking services at TCS in a fast-paced Agile environment.',
    experience: [
      {
        organization: 'Tata Consultancy Services (TCS)',
        period: '17/09/2025 – Present',
        role: 'Full-Stack Java / Cloud Software Engineer',
        bullets: [
          'Develop Java 17 / Spring Boot microservices for an enterprise banking platform using Spring Data JPA and Spring Security, with ACID-compliant transaction handling.',
          'Build secure, versioned REST APIs consumed by Angular and Vue.js frontends, improving client-facing workflow reliability.',
          'Containerize services with Docker and deploy to Kubernetes and AWS ECS, removing environment drift between dev, test and production.',
          'Automate build, test and release with Jenkins CI/CD; provision and run services on AWS (EC2, S3, RDS PostgreSQL, Lambda).',
          'Tune PostgreSQL schemas, indexes and queries to keep API latency low under load.',
        ],
      },
      {
        organization: 'S2O Solutions Pvt. Ltd., Pune',
        period: '13/03/2025 – 08/09/2025',
        role: 'Java & Cloud Developer Intern',
        bullets: [
          'Built Spring Boot microservices and REST APIs backed by PostgreSQL, with JavaScript/HTML/CSS frontends, as part of an Agile squad.',
          'Wrote multi-stage Dockerfiles and configured Kubernetes pods, services and ingress for service deployment.',
          'Automated deployments to AWS (EC2, S3) with Jenkins pipelines and Terraform scripts, reducing manual release steps.',
          'Raised code quality with JUnit/Mockito unit and integration tests; documented endpoints with Swagger/OpenAPI.',
        ],
      },
      {
        organization: 'KS Softech Pvt. Ltd.',
        period: '15/11/2024 – 15/02/2025',
        role: 'Software Developer Intern (Full-Stack & Mobile)',
        bullets: [
          'Developed responsive web interfaces with JavaScript, HTML5, CSS3 and component frameworks, alongside mobile clients.',
          'Integrated REST services with PostgreSQL and MySQL; configured AWS S3 for secure media and document storage.',
          'Delivered sprint work on schedule through daily stand-ups, code reviews and Git branching workflows.',
        ],
      },
    ],
    education: [
      {
        institution: 'University of Mumbai - Distance Learning Program',
        period: '2026 – Present',
        degree: 'Master of Computer Applications (MCA) – Currently Pursuing',
      },
      {
        institution: 'Pillai College of Arts, Commerce and Science',
        period: '2022 – 2025',
        degree: 'B.Sc. Computer Science',
      },
    ],
    skills: [
      {
        label: 'Backend & Languages',
        value:
          'Java (8/11/17), Spring Boot, Spring Cloud, Spring Security (JWT/OAuth2), Spring Data JPA, Hibernate, Microservices, Python, SQL',
      },
      {
        label: 'AI / GenAI',
        value: 'Claude API & Anthropic SDK, Prompt Engineering, Tool Use / Function Calling, LLM Integration',
      },
      {
        label: 'Frontend & Web',
        value: 'JavaScript (ES6+), TypeScript, Angular, Vue.js, HTML5, CSS3, Bootstrap, RESTful APIs',
      },
      {
        label: 'Cloud (AWS)',
        value: 'EC2, S3, RDS (PostgreSQL/MySQL), ECS, Lambda, IAM, CloudWatch, VPC, Serverless / Event-Driven Architecture',
      },
      {
        label: 'DevOps, Containers & Tools',
        value: 'Docker, Kubernetes (K8s), Jenkins (CI/CD), Terraform (IaC), Git/GitHub, Maven, Linux/Unix',
      },
      {
        label: 'Databases & Methodologies',
        value: 'PostgreSQL, MySQL, Redis, Query Optimization, Agile/Scrum, TDD (JUnit/Mockito), Swagger/OpenAPI',
      },
    ],
    projects: [
      {
        name: 'Cloud-Native Microservices E-Commerce Platform',
        stack: 'Java, Spring Boot, Angular, Docker, Kubernetes, AWS',
        bullets: [
          'Designed a microservices e-commerce platform with Spring Cloud API Gateway, an Angular SPA and AWS RDS PostgreSQL for transaction processing.',
          'Containerized with Docker, orchestrated on Kubernetes, and shipped via a Jenkins pipeline (test, build, deploy to AWS ECS) with zero-downtime releases.',
        ],
      },
      {
        name: 'Serverless Event-Driven Order Processing Engine',
        stack: 'Java, Spring Cloud Function, AWS Lambda, S3, PostgreSQL',
        bullets: [
          'Built an asynchronous order ingestion service where S3 events trigger AWS Lambda to process bulk order payloads.',
          'Used batch inserts, optimized joins and connection pooling on PostgreSQL to reach sub-100ms response times.',
        ],
      },
    ],
    certifications: [
      {
        name: 'AWS Certified Solutions Architect – Associate (SAA-C03)',
        date: 'October 2026',
        detail: 'Amazon Web Services | Validation Number: 0ea3d02f1c0e474fbd7480827224102d',
      },
      {
        name: 'Claude Certified Developer – Foundations',
        date: '',
        detail: 'Anthropic',
      },
    ],
  },
};
