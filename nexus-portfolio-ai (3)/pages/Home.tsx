
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Zap, Globe, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="relative">
      {/* Hero Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-indigo-500/10 to-transparent -z-10 blur-3xl opacity-50 rounded-full" />
      
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1 mb-8">
            <Sparkles size={14} className="text-indigo-400" />
            <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">Available for new opportunities</span>
          </div>
          
          <h1 className="font-display text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            I build <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400">intelligent</span> software.
          </h1>
          
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
            {PERSONAL_INFO.tagline}
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/contact" className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center space-x-2 shadow-xl shadow-indigo-600/30 group">
              <span>Work with me</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/about" className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center">
              View Portfolio
            </Link>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32">
          <div className="bg-slate-800/40 border border-slate-800 p-8 rounded-2xl hover:bg-slate-800/60 transition-colors">
            <div className="w-12 h-12 bg-indigo-500/20 rounded-lg flex items-center justify-center mb-6">
              <Code className="text-indigo-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">Modern Stack</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Expertise in React, Next.js, and TypeScript for building fast, type-safe, and scalable applications.
            </p>
          </div>
          <div className="bg-slate-800/40 border border-slate-800 p-8 rounded-2xl hover:bg-slate-800/60 transition-colors">
            <div className="w-12 h-12 bg-violet-500/20 rounded-lg flex items-center justify-center mb-6">
              <Zap className="text-violet-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">Performance First</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Optimized architectures that prioritize core web vitals and seamless user experiences.
            </p>
          </div>
          <div className="bg-slate-800/40 border border-slate-800 p-8 rounded-2xl hover:bg-slate-800/60 transition-colors">
            <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-6">
              <Globe className="text-purple-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">AI Integrated</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Leveraging the power of Gemini and LLMs to create smarter, adaptive user interfaces.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
