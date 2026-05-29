export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  github: string;
  linkedin?: string;
  live?: string;
}