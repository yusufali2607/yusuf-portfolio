import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Github, Linkedin, Mail, ShieldCheck, Database, Server, Cpu } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { JavaCodeCard } from './JavaCodeCard';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Bio & Intro */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-brand-indigo/10 border border-brand-indigo/30 backdrop-blur-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono text-cyan-300 font-medium tracking-wide">
                {portfolioData.personal.availability}
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-xs text-slate-300">Java &amp; Backend Systems</span>
            </div>

            {/* Intro Greeting */}
            <div className="flex items-center space-x-2 mb-3">
              <Sparkles className="w-4 h-4 text-brand-cyan animate-pulse" />
              <span className="text-sm sm:text-base font-mono text-brand-cyan tracking-wider font-semibold">
                Hi, I'm {portfolioData.personal.name}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15] mb-6">
              Java Developer building{' '}
              <span className="text-gradient-accent">scalable and reliable</span> software.
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-2xl mb-8">
              {portfolioData.personal.bio}
            </p>

            {/* Tech Highlights Quick Pills */}
            <div className="flex flex-wrap gap-2 mb-8 text-xs font-mono text-slate-300">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-dark-850 border border-slate-800 text-slate-200">
                <Cpu className="w-3.5 h-3.5 text-amber-400" />
                <span>Java 21</span>
              </span>
              <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-dark-850 border border-slate-800 text-slate-200">
                <Server className="w-3.5 h-3.5 text-emerald-400" />
                <span>Spring Boot</span>
              </span>
              <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-dark-850 border border-slate-800 text-slate-200">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-indigo" />
                <span>REST APIs</span>
              </span>
              <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-dark-850 border border-slate-800 text-slate-200">
                <Database className="w-3.5 h-3.5 text-cyan-400" />
                <span>MySQL</span>
              </span>
            </div>

            {/* CTA Buttons and Socials */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <button
                onClick={() => scrollTo('projects')}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-indigo via-brand-violet to-brand-indigo hover:opacity-95 text-white font-semibold text-sm shadow-glow-sm hover:shadow-glow-md transition-all cursor-pointer group"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => scrollTo('contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-dark-850 hover:bg-dark-800 text-slate-200 hover:text-white font-semibold text-sm border border-slate-700/80 hover:border-brand-indigo/40 transition-all cursor-pointer"
              >
                <span>Let's Connect</span>
                <Mail className="w-4 h-4 text-brand-cyan" />
              </button>

              {/* Social Links */}
              <div className="flex items-center space-x-2 pt-2 sm:pt-0 sm:pl-2">
                <a
                  href={portfolioData.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-3 rounded-xl bg-dark-850 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all shadow-sm"
                >
                  <Github className="w-5 h-5" />
                </a>

                <a
                  href={portfolioData.personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-3 rounded-xl bg-dark-850 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all shadow-sm"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Code Editor Visual Component */}
          <div className="lg:col-span-5 w-full flex justify-center">
            <JavaCodeCard />
          </div>

        </div>
      </div>
    </section>
  );
};
