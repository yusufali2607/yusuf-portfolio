import React from 'react';
import { Github, Linkedin, ArrowUp, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-dark-950 py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo & Role */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-brand-indigo/20 border border-brand-indigo/40 flex items-center justify-center">
              <Terminal className="w-4 h-4 text-brand-cyan" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">
                {portfolioData.personal.name}
              </div>
              <div className="text-xs font-mono text-slate-400">
                {portfolioData.personal.role} • Java &amp; Spring Ecosystem
              </div>
            </div>
          </div>

          {/* Copyright text */}
          <div className="text-xs text-slate-400 text-center font-mono">
            <span>&copy; 2026 {portfolioData.personal.name}. All rights reserved.</span>
          </div>

          {/* Social Links & Back to top button */}
          <div className="flex items-center space-x-4">
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-850 transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={portfolioData.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-850 transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              title="Scroll to top"
              className="p-2 rounded-lg bg-dark-900 border border-slate-800 hover:border-brand-indigo/50 text-slate-400 hover:text-white transition-all cursor-pointer shadow-sm"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
};
