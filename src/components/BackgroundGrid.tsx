import React from 'react';

export const BackgroundGrid: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Radial Gradient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[550px] bg-gradient-to-b from-brand-indigo/15 via-brand-violet/5 to-transparent rounded-full blur-3xl opacity-70" />
      <div className="absolute top-1/3 -left-48 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl opacity-50" />
      <div className="absolute top-2/3 -right-48 w-96 h-96 bg-brand-violet/10 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-10 left-1/3 w-[600px] h-[400px] bg-brand-indigo/10 rounded-full blur-3xl opacity-40" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 mask-radial" />
      
      {/* Ambient Vignette */}
      <div className="absolute inset-0 bg-radial-gradient" />
    </div>
  );
};
