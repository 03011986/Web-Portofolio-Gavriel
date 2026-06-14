export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  responsibilities: string[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  major: string;
}

export interface Certification {
  title: string;
  issuer: string;
  icon: string;
  isTech?: boolean;
}

export interface Award {
  title: string;
  event: string;
  category?: string;
  year: string;
}

export interface Poem {
  title: string;
  summary: string;
  text: string;
  year: string;
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  category: "Web" | "Data Science" | "AI";
  github?: string;
  live?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}
