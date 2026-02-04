
import { Skill, SkillCategory } from './types';

export const MY_SKILLS: Skill[] = [
  { name: 'TypeScript', level: 95, category: SkillCategory.PROGRAMMING },
  { name: 'Python', level: 90, category: SkillCategory.PROGRAMMING },
  { name: 'JavaScript', level: 98, category: SkillCategory.PROGRAMMING },
  { name: 'Rust', level: 75, category: SkillCategory.PROGRAMMING },
  { name: 'React', level: 98, category: SkillCategory.FRAMEWORKS },
  { name: 'Next.js', level: 95, category: SkillCategory.FRAMEWORKS },
  { name: 'Node.js', level: 90, category: SkillCategory.FRAMEWORKS },
  { name: 'Tailwind CSS', level: 98, category: SkillCategory.FRAMEWORKS },
  { name: 'Docker', level: 85, category: SkillCategory.TOOLS },
  { name: 'Git', level: 95, category: SkillCategory.TOOLS },
  { name: 'MongoDB', level: 88, category: SkillCategory.TOOLS },
  { name: 'AWS', level: 80, category: SkillCategory.TOOLS },
  { name: 'Figma', level: 85, category: SkillCategory.DESIGN },
  { name: 'Adobe XD', level: 70, category: SkillCategory.DESIGN },
];

export const PERSONAL_INFO = {
  name: 'Alex Rivera',
  role: 'Senior Full Stack Engineer & AI Architect',
  tagline: 'Crafting intelligent digital experiences that bridge the gap between complex backend systems and intuitive user interfaces.',
  about: `I am a software engineer with over 8 years of experience building scalable web applications. My passion lies in combining the power of modern frontend frameworks with cutting-edge AI technologies. Currently, I focus on building accessible, high-performance applications using React, Next.js, and the Gemini API.`,
  education: [
    { school: 'Tech Institute of Technology', degree: 'B.S. in Computer Science', year: '2016' },
    { school: 'Stanford Online', degree: 'Professional Certificate in Artificial Intelligence', year: '2020' }
  ],
  goals: [
    'Leading technical architecture for impactful AI-driven products.',
    'Contributing to open-source developer tooling.',
    'Mentoring the next generation of diverse engineers.'
  ]
};
