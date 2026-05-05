'use client';

import React, { useState, useEffect } from 'react';
import Icon from './ui/AppIcon';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 500) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-24 right-6 z-[45] flex items-center justify-center group animate-in fade-in slide-in-from-bottom-4">
      {/* Revolving Text Orbit */}
      <div className="absolute w-24 h-24 pointer-events-none animate-[spin_10s_linear_infinite] opacity-40 group-hover:opacity-100 transition-opacity duration-500">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <defs>
            <path
              id="circlePath"
              d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
            />
          </defs>
          <text className="text-[7.5px] font-900 fill-primary uppercase tracking-[0.2em]">
            <textPath xlinkHref="#circlePath">
              Inspireit Solutions • Back to Top • 
            </textPath>
          </text>
        </svg>
      </div>

      <button
        onClick={scrollToTop}
        className="relative w-12 h-12 rounded-full bg-primary/10 backdrop-blur-xl border border-primary/20 flex items-center justify-center text-primary shadow-2xl hover:bg-primary hover:text-primary-foreground transition-all duration-300 active:scale-90"
        aria-label="Back to Top"
      >
        <Icon name="ArrowUpIcon" size={20} className="relative z-10" />
        
        {/* Decorative pulse ring */}
        <div className="absolute inset-0 rounded-full border border-primary/40 animate-ping opacity-20 pointer-events-none" />
      </button>
    </div>
  );
}
