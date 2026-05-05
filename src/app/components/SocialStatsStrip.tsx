'use client';

import React from 'react';

export default function SocialStatsStrip() {
  return (
    <div className="bg-background/40 backdrop-blur-md border-y border-white/5 py-4 w-full relative z-20">
      <div className="max-w-[95rem] mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-3">
          {[
            { val: '40%+', label: 'avg IT spend reduction' },
            { val: '24/7', label: 'proactive monitoring' },
            { val: '$0', label: 'surprise invoices' },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-3 whitespace-nowrap group">
              <span className="text-2xl font-900 text-primary italic tracking-tighter group-hover:scale-110 transition-transform duration-300">
                {stat.val}
              </span>
              <span className="text-[11px] text-foreground/50 uppercase tracking-[0.2em] font-800">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
