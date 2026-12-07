export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectTechnology {
  name: string;
  icon?: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export type ProjectStatus = 'Completed' | 'In Progress' | 'On Hold';

export interface ProjectDetailModel {
  title: string;
  slug: string;
  overview: string;
  purpose: string;
  features: ProjectFeature[];
  technologies: ProjectTechnology[];
  implementationHighlights?: string[];
  challenges?: ProjectChallenge[];
  learnings: string[];
  screenshots: string[];
  frontendUrl?: string;
  backendUrl?: string;
  liveUrl?: string;
  status?: ProjectStatus;
}
