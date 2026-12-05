export type CertificationCategory =
  | 'AWS'
  | 'Cloud Computing'
  | 'Artificial Intelligence'
  | 'Generative AI'
  | 'Programming'
  | 'Software Development'
  | 'Database'
  | 'Other Professional Certifications';

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  accreditation: string | null;
  issueDate: string;
  displayDate: string;
  expirationDate: string | null;
  credentialId: string | null;
  verificationUrl: string | null;
  redirectOnClick: boolean;
  category: CertificationCategory;
  skills: string[];
  duration: string | null;
  featured: boolean;
  originalFilename: string;
  originalPath: string;
  thumbUrl: string;
  fullUrl: string;
}

export interface CertificationsDataset {
  totalCount: number;
  deduplicatedRemoved: Array<{
    removedFilename: string;
    keptFilename: string;
    reason: string;
  }>;
  certifications: Certification[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  skills: string[];
}

export interface ArchitectureNode {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  status: 'Production / Verified' | 'Active Development' | 'Repository Initialized';
  technologies: string[];
  features: string[];
  highlights?: string[];
  architecture?: {
    title: string;
    nodes: ArchitectureNode[];
  };
  githubUrl: string;
  liveDemoUrl?: string;
}
