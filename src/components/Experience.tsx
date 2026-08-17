import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, Layers, Cpu, Terminal, Edit3 } from 'lucide-react';
import { portfolioData, ExperienceItem } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-indigo/10 border border-brand-indigo/20 text-xs font-mono text-cyan-400 mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>03. CAREER TIMELINE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Work Experience
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-indigo via-brand-violet to-brand-cyan rounded-full mt-3 mb-4" />
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Professional track record of building server-side applications, optimizing databases, and collaborating in agile engineering teams.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Glowing Line */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 -translate-x-1/2 w-0.5 bg-gradient-to-b from-brand-indigo via-brand-violet/50 to-transparent hidden sm:block" />

          <div className="space-y-12">
            {portfolioData.experience.map((item: ExperienceItem, index: number) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  } gap-6 md:gap-10`}
                >
                  {/* Timeline Center Node */}
                  <div className="hidden sm:flex absolute left-4 md:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-dark-950 border-2 border-brand-indigo items-center justify-center shadow-glow-sm z-20">
                    <Briefcase className="w-4 h-4 text-brand-cyan" />
                  </div>

                  {/* Empty Spacer Column for Desktop */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Card Column */}
                  <div className="w-full md:w-1/2">
                    <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 border border-slate-800/90 relative group">
                      
                      {/* Placeholder Notification Pill */}
                      {item.isPlaceholder && (
                        <div className="mb-4 inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-[11px] font-mono text-amber-300">
                          <Edit3 className="w-3 h-3" />
                          <span>Customizable Role Placeholder</span>
                        </div>
                      )}

                      {/* Header Info */}
                      <div className="mb-4">
                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-brand-cyan transition-colors">
                          {item.title}
                        </h3>
                        <div className="text-sm font-semibold text-brand-indigo mt-0.5">
                          {item.company}
                        </div>

                        <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs font-mono text-slate-400 mt-2">
                          <span className="flex items-center space-x-1">
                            <Calendar className="w-3.5 h-3.5 text-slate-500" />
                            <span>{item.duration}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-500" />
                            <span>{item.location}</span>
                          </span>
                        </div>
                      </div>

                      {/* Responsibilities */}
                      <div className="mb-5">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 flex items-center space-x-1">
                          <Layers className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Key Responsibilities:</span>
                        </h4>
                        <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                          {item.responsibilities.map((resp, rIdx) => (
                            <li key={rIdx} className="flex items-start space-x-2">
                              <span className="text-brand-indigo mt-1 text-xs">•</span>
                              <span className="leading-relaxed">{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Major Contributions */}
                      <div className="mb-5 bg-dark-950/60 rounded-xl p-3.5 border border-slate-800/80">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2 flex items-center space-x-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Major Contributions:</span>
                        </h4>
                        <ul className="space-y-1.5 text-xs text-slate-300">
                          {item.contributions.map((contrib, cIdx) => (
                            <li key={cIdx} className="flex items-start space-x-2">
                              <span className="text-emerald-400">✔</span>
                              <span className="leading-relaxed">{contrib}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies Used */}
                      <div className="pt-3 border-t border-slate-800/60">
                        <div className="text-[11px] font-mono text-slate-400 mb-2 flex items-center space-x-1">
                          <Cpu className="w-3 h-3 text-brand-indigo" />
                          <span>Tech Stack:</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {item.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded bg-dark-950 text-slate-300 border border-slate-800 text-[11px] font-mono"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Development Practices */}
                      {item.practices && item.practices.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.practices.map((practice) => (
                            <span
                              key={practice}
                              className="px-2 py-0.5 rounded bg-brand-indigo/10 text-brand-cyan border border-brand-indigo/20 text-[10px] font-mono"
                            >
                              {practice}
                            </span>
                          ))}
                        </div>
                      )}

                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
