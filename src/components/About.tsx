import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Code2, Layers, Sparkles, CheckCircle2, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const About: React.FC = () => {
  const getStatIcon = (iconName: string) => {
    switch (iconName) {
      case 'Briefcase':
        return <Briefcase className="w-5 h-5 text-brand-indigo" />;
      case 'Code2':
        return <Code2 className="w-5 h-5 text-brand-cyan" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-emerald-400" />;
      case 'Sparkles':
      default:
        return <Sparkles className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <section id="about" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-indigo/10 border border-brand-indigo/20 text-xs font-mono text-cyan-400 mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>01. WHO I AM</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {portfolioData.about.heading}
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-indigo via-brand-violet to-brand-cyan rounded-full mt-3 mb-4" />
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            {portfolioData.about.subheading}
          </p>
        </div>

        {/* 2-Column Content: Narrative + Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Narrative & Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-5 text-slate-300/90 leading-relaxed text-sm sm:text-base"
          >
            {portfolioData.about.paragraphs.map((p, idx) => (
              <p key={idx} className="p-0.5">
                {p}
              </p>
            ))}

            {/* Core Tech Stack Mention Strip */}
            <div className="pt-4">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                Core Technologies &amp; Standards:
              </h4>
              <div className="flex flex-wrap gap-2">
                {portfolioData.about.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-dark-850 border border-slate-800 text-xs font-mono text-slate-200 hover:border-brand-indigo/40 hover:text-white transition-all shadow-sm"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-cyan" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Key Statistics Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {portfolioData.stats.map((stat, index) => (
              <div
                key={index}
                className="glass-card glass-card-hover p-6 rounded-2xl flex flex-col justify-between relative overflow-hidden group border border-slate-800/80"
              >
                {/* Decorative corner glow */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-indigo/10 rounded-full blur-2xl group-hover:bg-brand-indigo/20 transition-all duration-300" />

                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-dark-950 border border-slate-800 shadow-inner">
                    {getStatIcon(stat.icon)}
                  </div>
                  <span className="text-xs font-mono text-slate-500">#{index + 1}</span>
                </div>

                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-1 group-hover:text-brand-cyan transition-colors">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </div>
                  <div className="text-[11px] text-slate-500 font-mono mt-1">
                    {stat.detail}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};
