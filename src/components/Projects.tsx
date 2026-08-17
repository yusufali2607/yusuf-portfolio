import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, CheckCircle, Terminal, Radio, Database } from 'lucide-react';
import { portfolioData, Project } from '../data/portfolioData';

export const Projects: React.FC = () => {
  const getProjectVisual = (projectId: string) => {
    if (projectId === 'chatroom-web-app') {
      return (
        <div className="w-full h-full bg-gradient-to-br from-dark-950 via-dark-900 to-dark-850 p-4 sm:p-5 flex flex-col justify-between font-mono text-xs text-slate-300 relative overflow-hidden">
          {/* Subtle glow circle */}
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-brand-indigo/20 rounded-full blur-2xl" />

          {/* Top terminal bar */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              <span className="text-[11px] text-slate-400 font-sans ml-1">WebSocket Live Stream</span>
            </div>
            <span className="flex items-center space-x-1 text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              <Radio className="w-3 h-3 animate-pulse text-emerald-400" />
              <span>STOMP ACTIVE</span>
            </span>
          </div>

          {/* Chatroom Mock Interface */}
          <div className="space-y-2.5 py-4">
            <div className="flex items-start space-x-2">
              <div className="w-6 h-6 rounded-full bg-brand-indigo/30 border border-brand-indigo/50 flex items-center justify-center text-[10px] text-brand-cyan font-bold">
                YA
              </div>
              <div className="bg-slate-800/80 rounded-lg p-2 text-[11px] max-w-[85%] border border-slate-700/50">
                <div className="text-cyan-300 text-[10px] font-semibold">Yusuf Ali [Admin]</div>
                <div>Connected to WebSocket endpoint /ws-chat on port 8080.</div>
              </div>
            </div>

            <div className="flex items-start space-x-2">
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-[10px] text-emerald-300 font-bold">
                CL
              </div>
              <div className="bg-slate-800/50 rounded-lg p-2 text-[11px] max-w-[85%] border border-slate-700/30">
                <div className="text-emerald-400 text-[10px] font-semibold">Client Session</div>
                <div>Message acknowledged via STOMP broker in &lt;12ms.</div>
              </div>
            </div>

            <div className="bg-dark-950/80 rounded-md p-2 text-[10px] font-mono text-slate-400 border border-slate-800 flex items-center justify-between">
              <span>Docker Container: springboot-chat-app:latest</span>
              <span className="text-brand-indigo">SonarQube: Pass (0 Bugs)</span>
            </div>
          </div>

          {/* Bottom stats footer */}
          <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
            <span>Protocol: WS / WSS</span>
            <span>Latency: 8ms</span>
            <span className="text-cyan-400">CI/CD: Jenkins Verified</span>
          </div>
        </div>
      );
    }

    // Default: Employee Payroll System
    return (
      <div className="w-full h-full bg-gradient-to-br from-dark-950 via-dark-900 to-dark-850 p-4 sm:p-5 flex flex-col justify-between font-mono text-xs text-slate-300 relative overflow-hidden">
        {/* Subtle glow circle */}
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-brand-cyan/20 rounded-full blur-2xl" />

        {/* Top terminal bar */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            <span className="text-[11px] text-slate-400 font-sans ml-1">Payroll System Dashboard</span>
          </div>
          <span className="flex items-center space-x-1 text-[10px] text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
            <Database className="w-3 h-3 text-cyan-400" />
            <span>MYSQL SYNC</span>
          </span>
        </div>

        {/* Mock Payroll Table & API */}
        <div className="space-y-2 py-3">
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-dark-950/80 rounded-lg p-2 border border-slate-800">
              <div className="text-[10px] text-slate-500 uppercase">Employees</div>
              <div className="text-base font-bold text-white">128</div>
            </div>
            <div className="bg-dark-950/80 rounded-lg p-2 border border-slate-800">
              <div className="text-[10px] text-slate-500 uppercase">Payroll Run</div>
              <div className="text-base font-bold text-emerald-400">99.8%</div>
            </div>
            <div className="bg-dark-950/80 rounded-lg p-2 border border-slate-800">
              <div className="text-[10px] text-slate-500 uppercase">ORM Sessions</div>
              <div className="text-base font-bold text-cyan-400">Active</div>
            </div>
          </div>

          <div className="bg-dark-950/90 rounded-lg p-2.5 border border-slate-800 space-y-1 text-[11px]">
            <div className="flex justify-between text-slate-400 pb-1 border-b border-slate-800/60">
              <span>GET /api/v1/payroll/calculate</span>
              <span className="text-emerald-400 font-semibold">200 OK</span>
            </div>
            <div className="text-[10px] text-slate-400">
              Hibernate: <span className="text-amber-300">@Transactional</span> EntityManager committed 128 ledger entries.
            </div>
          </div>
        </div>

        {/* Bottom stats footer */}
        <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
          <span>Client: Angular 16+</span>
          <span>Security: Spring Security</span>
          <span className="text-emerald-400">Schema: 3NF Relational</span>
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className="py-20 lg:py-28 relative bg-dark-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-indigo/10 border border-brand-indigo/20 text-xs font-mono text-cyan-400 mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>04. FEATURED WORK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Featured Projects
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-indigo via-brand-violet to-brand-cyan rounded-full mt-3 mb-4" />
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Architected for performance, real-time events, and enterprise data processing. Built using modern Java &amp; Spring Boot stacks.
          </p>
        </div>

        {/* Projects List */}
        <div className="space-y-12">
          {portfolioData.projects.map((project: Project, index: number) => {
            const isReversed = index % 2 !== 0;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="glass-card rounded-2xl border border-slate-800/90 overflow-hidden group hover:border-brand-indigo/40 transition-all duration-300 shadow-xl"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                  
                  {/* Visual Preview / Mockup Column */}
                  <div className={`lg:col-span-6 min-h-[260px] sm:min-h-[300px] border-b lg:border-b-0 ${
                    isReversed ? 'lg:order-2 lg:border-l border-slate-800' : 'lg:border-r border-slate-800'
                  }`}>
                    {getProjectVisual(project.id)}
                  </div>

                  {/* Details Column */}
                  <div className={`lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between ${
                    isReversed ? 'lg:order-1' : ''
                  }`}>
                    <div>
                      {/* Badge and Category */}
                      <div className="flex items-center space-x-2 mb-3">
                        <span className="px-2.5 py-1 rounded-full bg-brand-indigo/15 border border-brand-indigo/30 text-cyan-300 text-xs font-mono font-medium">
                          {project.badge || project.category}
                        </span>
                        <span className="text-xs text-slate-500 font-mono">#{project.id}</span>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-brand-cyan transition-colors">
                        {project.title}
                      </h3>

                      {/* Description */}
                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                        {project.description}
                      </p>

                      {/* Key Features Checkmarks */}
                      <div className="mb-6 space-y-2">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 flex items-center space-x-1.5">
                          <CheckCircle className="w-3.5 h-3.5 text-brand-cyan" />
                          <span>Architectural Features:</span>
                        </h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                          {project.features.map((feature, fIdx) => (
                            <li key={fIdx} className="flex items-start space-x-2">
                              <span className="text-brand-indigo mt-0.5 text-xs">✔</span>
                              <span className="leading-snug">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech Stack Chips */}
                      <div className="mb-8">
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded bg-dark-950 text-slate-200 border border-slate-800 text-xs font-mono"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Action Links Buttons */}
                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800/80">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-dark-850 hover:bg-dark-800 text-slate-200 hover:text-white font-medium text-xs border border-slate-700 hover:border-slate-600 transition-all shadow-sm"
                      >
                        <Github className="w-4 h-4" />
                        <span>GitHub Repository</span>
                      </a>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-brand-indigo/20 hover:bg-brand-indigo/30 text-brand-cyan font-medium text-xs border border-brand-indigo/40 hover:border-brand-indigo transition-all shadow-sm"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </a>
                    </div>

                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
