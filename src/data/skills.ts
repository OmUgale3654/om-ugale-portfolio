import { SkillCategory } from '../types/portfolio';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages for backend & AI systems',
    accent: 'indigo',
    skills: ['Java', 'Python', 'SQL'],
  },
  {
    id: 'backend',
    title: 'Backend Engineering',
    subtitle: 'Enterprise APIs, microservices & business logic',
    accent: 'sky',
    skills: ['Spring Boot', 'REST APIs', 'FastAPI', 'Django'],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    subtitle: 'Modern SPAs & responsive interfaces',
    accent: 'emerald',
    skills: ['React', 'Angular', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    subtitle: 'Containerization, orchestration & AWS cloud',
    accent: 'amber',
    skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Git'],
  },
  {
    id: 'ai-genai',
    title: 'AI & GenAI',
    subtitle: 'Retrieval pipelines, agents & intelligent automation',
    accent: 'violet',
    skills: [
      'Generative AI',
      'RAG',
      'LangChain',
      'ChromaDB',
      'LLM Integration',
      'MCP',
      'Playwright',
    ],
  },
];
