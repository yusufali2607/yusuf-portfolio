import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, BookOpen, Terminal, Edit3 } from 'lucide-react';
import { portfolioData, EducationItem } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 lg:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-indigo/10 border border-brand-indigo/20 text-xs font-mono text-cyan-400 mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>05. ACADEMIC FOUNDATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-indigo via-brand-violet to-brand-cyan rounded-full mt-3 mb-4" />
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Formal foundations in Computer Science principles, algorithms, and software engineering methodologies.
          </p>
        </div>

        {/* Education List */}
        <div className="max-w-3xl mx-auto space-y-6">
          {portfolioData.education.map((item: EducationItem, idx: number) => (
            <motion.div
              key={item.id || idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-slate-800/90 relative group"
            >
              {item.isPlaceholder && (
                <div className="mb-4 inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-[11px] font-mono text-amber-300">
                  <Edit3 className="w-3 h-3" />
                  <span>Customizable Education Placeholder</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                <div className="flex items-start space-x-3.5">
                  <div className="p-3 rounded-xl bg-dark-950 border border-slate-800 shadow-inner group-hover:border-slate-700 transition-colors">
                    <GraduationCap className="w-6 h-6 text-brand-indigo" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-brand-cyan transition-colors">
                      {item.degree}
                    </h3>
                    <div className="text-sm font-semibold text-brand-indigo mt-0.5">
                      {item.institution}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 text-xs font-mono text-slate-400 pl-12 sm:pl-0">
                  <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-dark-950 border border-slate-800">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>{item.graduationYear}</span>
                  </span>
                  {item.location && (
                    <span className="inline-flex items-center space-x-1 text-slate-500">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{item.location}</span>
                    </span>
                  )}
                </div>
              </div>

              {item.highlights && item.highlights.length > 0 && (
                <div className="mt-4 pt-4 border-t border-slate-800/60 pl-0 sm:pl-14">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 flex items-center space-x-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-brand-cyan" />
                    <span>Academic Highlights &amp; Coursework:</span>
                  </h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
                    {item.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="leading-relaxed text-slate-300">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
