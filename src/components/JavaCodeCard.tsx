import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Terminal, Play, RotateCcw, FileCode2 } from 'lucide-react';

export const JavaCodeCard: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [showOutput, setShowOutput] = useState(false);

  const rawCode = `public class Developer {
    String role = "Java Developer";
    String[] skills = {
        "Java",
        "Spring Boot",
        "REST APIs",
        "MySQL"
    };

    public void buildApplication() {
        System.out.println("Building scalable & reliable backend systems...");
    }
}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(rawCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRun = () => {
    setIsRunning(true);
    setShowOutput(true);
    setTimeout(() => {
      setIsRunning(false);
    }, 900);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="relative w-full max-w-lg mx-auto lg:max-w-none group"
    >
      {/* Ambient glow behind card */}
      <div className="absolute -inset-1 bg-gradient-to-r from-brand-indigo/30 via-brand-violet/20 to-brand-cyan/30 rounded-2xl blur-xl opacity-60 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse-slow" />

      {/* Code Window */}
      <div className="relative rounded-xl overflow-hidden glass-card border border-slate-700/60 shadow-2xl bg-dark-900/90">
        {/* Window Top Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-dark-950/90 border-b border-slate-800/80">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 hover:bg-rose-500 transition-colors inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 hover:bg-amber-500 transition-colors inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 hover:bg-emerald-500 transition-colors inline-block" />
          </div>

          <div className="flex items-center space-x-2 px-3 py-1 rounded-md bg-dark-850 border border-slate-800 text-xs font-mono text-slate-300">
            <FileCode2 className="w-3.5 h-3.5 text-amber-400" />
            <span>Developer.java</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleRun}
              disabled={isRunning}
              title="Compile and Run"
              className="flex items-center space-x-1 px-2.5 py-1 text-xs font-mono rounded bg-brand-indigo/15 text-brand-indigo hover:bg-brand-indigo/25 border border-brand-indigo/30 transition-all cursor-pointer disabled:opacity-50"
            >
              {isRunning ? (
                <RotateCcw className="w-3 h-3 animate-spin" />
              ) : (
                <Play className="w-3 h-3 fill-current" />
              )}
              <span className="hidden sm:inline">Run</span>
            </button>

            <button
              onClick={handleCopy}
              title="Copy code"
              className="p-1.5 rounded text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Code Content */}
        <div className="p-4 sm:p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-slate-200">
          <div className="table w-full border-spacing-0">
            <div className="table-row text-slate-600 select-none">
              <span className="table-cell pr-4 text-right select-none text-slate-600 text-xs">01</span>
              <span className="table-cell">
                <span className="text-pink-400 font-semibold">public class</span>{' '}
                <span className="text-cyan-300 font-bold">Developer</span> {'{'}
              </span>
            </div>

            <div className="table-row text-slate-600 select-none">
              <span className="table-cell pr-4 text-right select-none text-slate-600 text-xs">02</span>
              <span className="table-cell pl-4">
                <span className="text-cyan-400">String</span>{' '}
                <span className="text-slate-200">role</span> ={' '}
                <span className="text-emerald-300">"Java Developer"</span>;
              </span>
            </div>

            <div className="table-row text-slate-600 select-none">
              <span className="table-cell pr-4 text-right select-none text-slate-600 text-xs">03</span>
              <span className="table-cell pl-4">
                <span className="text-cyan-400">String</span>[]{' '}
                <span className="text-slate-200">skills</span> = {'{'}
              </span>
            </div>

            <div className="table-row text-slate-600 select-none">
              <span className="table-cell pr-4 text-right select-none text-slate-600 text-xs">04</span>
              <span className="table-cell pl-8">
                <span className="text-emerald-300">"Java"</span>,
              </span>
            </div>

            <div className="table-row text-slate-600 select-none">
              <span className="table-cell pr-4 text-right select-none text-slate-600 text-xs">05</span>
              <span className="table-cell pl-8">
                <span className="text-emerald-300">"Spring Boot"</span>,
              </span>
            </div>

            <div className="table-row text-slate-600 select-none">
              <span className="table-cell pr-4 text-right select-none text-slate-600 text-xs">06</span>
              <span className="table-cell pl-8">
                <span className="text-emerald-300">"REST APIs"</span>,
              </span>
            </div>

            <div className="table-row text-slate-600 select-none">
              <span className="table-cell pr-4 text-right select-none text-slate-600 text-xs">07</span>
              <span className="table-cell pl-8">
                <span className="text-emerald-300">"MySQL"</span>
              </span>
            </div>

            <div className="table-row text-slate-600 select-none">
              <span className="table-cell pr-4 text-right select-none text-slate-600 text-xs">08</span>
              <span className="table-cell pl-4">
                {'}'};
              </span>
            </div>

            <div className="table-row text-slate-600 select-none">
              <span className="table-cell pr-4 text-right select-none text-slate-600 text-xs">09</span>
              <span className="table-cell">&nbsp;</span>
            </div>

            <div className="table-row text-slate-600 select-none">
              <span className="table-cell pr-4 text-right select-none text-slate-600 text-xs">10</span>
              <span className="table-cell pl-4">
                <span className="text-pink-400 font-semibold">public void</span>{' '}
                <span className="text-blue-400 font-medium">buildApplication</span>() {'{'}
              </span>
            </div>

            <div className="table-row text-slate-600 select-none">
              <span className="table-cell pr-4 text-right select-none text-slate-600 text-xs">11</span>
              <span className="table-cell pl-8">
                <span className="text-yellow-300">System</span>.out.
                <span className="text-blue-300">println</span>(
                <span className="text-emerald-300">"Ready to build scalable software!"</span>
                );
              </span>
            </div>

            <div className="table-row text-slate-600 select-none">
              <span className="table-cell pr-4 text-right select-none text-slate-600 text-xs">12</span>
              <span className="table-cell pl-4">{'}'}</span>
            </div>

            <div className="table-row text-slate-600 select-none">
              <span className="table-cell pr-4 text-right select-none text-slate-600 text-xs">13</span>
              <span className="table-cell">{'}'}</span>
            </div>
          </div>
        </div>

        {/* Live Output Terminal Simulation */}
        <AnimatePresence>
          {showOutput && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-slate-800 bg-dark-950/95 p-3.5 font-mono text-xs text-slate-300"
            >
              <div className="flex items-center justify-between text-slate-500 pb-1.5 mb-1.5 border-b border-slate-800/60">
                <div className="flex items-center space-x-1.5 text-xs text-slate-400">
                  <Terminal className="w-3.5 h-3.5 text-brand-indigo" />
                  <span>Terminal Output</span>
                </div>
                <button
                  onClick={() => setShowOutput(false)}
                  className="text-slate-500 hover:text-slate-300 text-xs"
                >
                  Close
                </button>
              </div>

              {isRunning ? (
                <div className="flex items-center space-x-2 text-brand-indigo py-1">
                  <RotateCcw className="w-3.5 h-3.5 animate-spin" />
                  <span>$ javac Developer.java &amp;&amp; java Developer...</span>
                </div>
              ) : (
                <div className="space-y-1">
                  <div className="text-slate-500">$ java dev.yusufali.Developer</div>
                  <div className="text-emerald-400 flex items-center space-x-1.5 font-semibold">
                    <span>✔</span>
                    <span>Ready to build scalable software!</span>
                  </div>
                  <div className="text-slate-400 text-[11px]">
                    Status: <span className="text-cyan-400 font-semibold">200 OK</span> • JVM 21 (LTS) • Spring Framework Ready
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Status Bar */}
        <div className="px-4 py-2 bg-dark-950/70 border-t border-slate-800/50 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <div className="flex items-center space-x-3">
            <span className="flex items-center space-x-1 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>UTF-8</span>
            </span>
            <span>Java 21</span>
            <span className="hidden sm:inline">Spring Boot 3.x</span>
          </div>
          <div className="text-brand-indigo font-medium">Ready to Deploy</div>
        </div>
      </div>
    </motion.div>
  );
};
