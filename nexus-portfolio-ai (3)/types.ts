
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: SkillCategory;
  icon?: string;
}

export enum SkillCategory {
  PROGRAMMING = 'Programming Languages',
  FRAMEWORKS = 'Frameworks & Libraries',
  TOOLS = 'Tools & DevOps',
  DESIGN = 'Design & UI/UX'
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
