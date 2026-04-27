export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  thumbnail: string;
  year: string;
  client?: string;
  link?: string;
  caseStudy: {
    overview: string;
    goal: string;
    process: string;
    images: string[];
    outcome: string;
  };
}

export interface Skill {
  name: string;
  icon?: string;
}

export interface Tool {
  name: string;
  icon?: string;
}
