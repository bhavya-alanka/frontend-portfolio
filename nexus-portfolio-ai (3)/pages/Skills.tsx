
import React from 'react';
import SkillCard from '../components/SkillCard';
import { MY_SKILLS } from '../constants';
import { SkillCategory } from '../types';

const Skills: React.FC = () => {
  const categories = Object.values(SkillCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h2 className="font-display text-4xl font-bold mb-4">Technical Arsenal</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          A comprehensive overview of the tools and technologies I use to bring ideas to life. 
          Continuously learning and adapting to the evolving ecosystem.
        </p>
      </div>

      <div className="space-y-16">
        {categories.map((category) => {
          const skillsInCategory = MY_SKILLS.filter(s => s.category === category);
          if (skillsInCategory.length === 0) return null;

          return (
            <div key={category}>
              <div className="flex items-center space-x-4 mb-8">
                <h3 className="text-xl font-bold text-white whitespace-nowrap">{category}</h3>
                <div className="h-px w-full bg-gradient-to-r from-slate-800 to-transparent" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {skillsInCategory.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Skills;
