import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Server, Database, Cloud, Layout, Wrench, Terminal, Sparkles, Check } from 'lucide-react';
import { portfolioData, SkillCategory } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Server':
        return <Server className="w-5 h-5 text-brand-indigo" />;
      case 'Database':
        return <Database className="w-5 h-5 text-cyan-400" />;
      case 'Cloud':
        return <Cloud className="w-5 h-5 text-brand-violet" />;
      case 'Layout':
        return <Layout className="w-5 h-5 text-emerald-400" />;
      case 'Wrench':
      default:
        return <Wrench className="w-5 h-5 text-amber-400" />;
    }
  };

  const categories = ['All', ...portfolioData.skills.map((s) => s.title)];

  const filteredSkills = selectedCategory === 'All'
    ? portfolioData.skills
    : portfolioData.skills.filter((s) => s.title === selectedCategory);

  return (
    <section id="skills" className="py-20 lg:py-28 relative bg-dark-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-indigo/10 border border-brand-indigo/20 text-xs font-mono text-cyan-400 mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>02. TECHNICAL ARSENAL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Skills &amp; Technologies
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-indigo via-brand-violet to-brand-cyan rounded-full mt-3 mb-4" />
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Comprehensive breakdown of backend frameworks, database systems, DevOps tooling, and developer utilities.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-8 max-w-3xl">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-brand-indigo text-white shadow-glow-sm border border-brand-indigo'
                      : 'bg-dark-850 text-slate-400 hover:text-slate-200 hover:bg-dark-800 border border-slate-800'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((category: SkillCategory, idx: number) => (
              <motion.div
                key={category.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between border border-slate-800/90 relative overflow-hidden group"
              >
                {/* Header with icon */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-dark-950 border border-slate-800 shadow-inner group-hover:border-slate-700 transition-colors">
                      {getCategoryIcon(category.iconName)}
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-dark-950/80 text-slate-400 border border-slate-800">
                      {category.skills.length} tools
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-brand-cyan transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                    {category.description}
                  </p>
                </div>

                {/* Skill Badges List */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/60">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-dark-950/90 hover:bg-dark-900 border border-slate-800 hover:border-brand-indigo/40 text-xs font-mono text-slate-200 transition-all group-hover:shadow-sm"
                    >
                      <Check className="w-3 h-3 text-brand-indigo shrink-0" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom banner note */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-2 text-xs font-mono text-slate-400 bg-dark-900/80 px-4 py-2 rounded-xl border border-slate-800">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Continuously evolving with modern Java 21+ features and cloud-native architecture</span>
          </div>
        </div>

      </div>
    </section>
  );
};
