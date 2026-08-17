import React from 'react';
import { motion } from 'framer-motion';
import { Award, PlusCircle, Terminal, ExternalLink, ShieldCheck } from 'lucide-react';
import { portfolioData, CertificationItem } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-20 lg:py-24 relative bg-dark-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-indigo/10 border border-brand-indigo/20 text-xs font-mono text-cyan-400 mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>06. CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Certifications &amp; Badges
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-indigo via-brand-violet to-brand-cyan rounded-full mt-3 mb-4" />
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Professional verifications, industry certifications, and continuous technical education.
          </p>
        </div>

        {/* Certifications Container */}
        <div className="max-w-3xl mx-auto space-y-6">
          
          {/* Active / Placeholder Certifications */}
          {portfolioData.certifications.map((cert: CertificationItem) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 border border-slate-800/90 relative group"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-start space-x-3.5">
                  <div className="p-3 rounded-xl bg-dark-950 border border-slate-800 shadow-inner group-hover:border-slate-700 transition-colors">
                    <Award className="w-6 h-6 text-brand-indigo" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-brand-cyan transition-colors">
                      {cert.title}
                    </h3>
                    <div className="text-xs sm:text-sm font-medium text-brand-indigo mt-0.5">
                      {cert.issuer}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400 mt-2">
                      <span>Issued: {cert.issueDate}</span>
                      {cert.credentialId && (
                        <span>• ID: {cert.credentialId}</span>
                      )}
                    </div>
                  </div>
                </div>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-dark-950 hover:bg-dark-900 border border-slate-800 hover:border-brand-indigo text-xs font-mono text-slate-300 transition-all self-start"
                  >
                    <span>Verify</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              {cert.skills && (
                <div className="mt-4 pt-3 border-t border-slate-800/60 flex flex-wrap gap-1.5 pl-0 sm:pl-12">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded bg-dark-950 border border-slate-800 text-[11px] font-mono text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}

          {/* Clean Invitation Placeholder Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border-2 border-dashed border-slate-800 hover:border-brand-indigo/40 bg-dark-950/40 p-6 sm:p-8 text-center transition-colors"
          >
            <div className="w-12 h-12 rounded-full bg-brand-indigo/10 border border-brand-indigo/30 flex items-center justify-center mx-auto mb-3 text-brand-cyan">
              <PlusCircle className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-white mb-1">
              Add Your Certifications
            </h4>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto mb-4 leading-relaxed">
              Have AWS, Oracle Java SE, Spring Professional, or Coursera credentials? You can easily plug them into <code className="text-brand-cyan font-mono text-xs bg-dark-900 px-1.5 py-0.5 rounded">src/data/portfolioData.ts</code>.
            </p>
            <div className="inline-flex items-center space-x-2 text-xs font-mono text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Structured verification badges ready for instant rendering</span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
