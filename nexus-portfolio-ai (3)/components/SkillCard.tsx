
import React from 'react';
import { Skill } from '../types';

interface SkillCardProps {
  skill: Skill;
}

const SkillCard: React.FC<SkillCardProps> = ({ skill }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 p-5 rounded-xl hover:border-indigo-500/50 transition-all group">
      <div className="flex justify-between items-center mb-3">
        <h4 className="font-semibold text-slate-200 group-hover:text-indigo-400 transition-colors">{skill.name}</h4>
        <span className="text-xs font-mono text-slate-500 bg-slate-900 px-2 py-1 rounded">{skill.level}%</span>
      </div>
      <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-indigo-600 to-violet-500 transition-all duration-1000 ease-out"
          style={{ width: `${skill.level}%` }}
        />
      </div>
    </div>
  );
};

export default SkillCard;
