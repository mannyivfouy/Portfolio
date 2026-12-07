export type ProjectStatus = 'Completed' | 'In Progress' | 'On Hold';
export interface Project {
  title: string;
  slug: string;
  description: string;
  image: string;
  category: string;
  technologies: string[];
  featured: boolean;
  status?: ProjectStatus
}
