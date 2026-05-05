'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';

const STEPS = [
  {
    title: 'Forensic Audit',
    desc: 'We map every endpoint, server, and vulnerability to define your current threat baseline.',
    icon: 'MagnifyingGlassIcon',
    color: 'primary'
  },
  {
    title: 'Security Hardening',
    desc: 'Deployment of our signature security stack: AI-threat detection, encryption, and 24/7 monitoring.',
    icon: 'ShieldCheckIcon',
    color: 'blue-500'
  },
  {
    title: 'Efficiency Optimization',
    desc: 'Cloud migration and infrastructure tuning to reduce IT spend by up to 40%.',
    icon: 'ChartBarIcon',
    color: 'purple-500'
  },
  {
    title: 'Strategic Scaling',
    desc: 'Quarterly strategy sessions to ensure your technology accelerates your business growth.',
    icon: 'RocketLaunchIcon',
    color: 'green-500'
  }
];

export default function PartnershipBlueprint() {
  return (
    <section id="partnership" className="py-32 relative bg-background overflow-hidden">
      <div className="max-w-[95rem] mx-auto px-4 sm:px-6">
        
        <div className="text-center space-y-4 mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-900 uppercase tracking-widest">
            The Inspireit Protocol
          </div>
          <h2 className="text-5xl sm:text-7xl font-900 uppercase italic tracking-tighter leading-none">
            Path To <span className="text-foreground/20">Partnership.</span>
          </h2>
          <p className="text-xl text-foreground/40 max-w-2xl mx-auto">
            Zero friction. Total transparency. Our 4-stage onboarding ensures your business is protected and optimized within 30 days.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line - Desktop Only */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-foreground/5 to-transparent -translate-y-1/2 z-0" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {STEPS.map((step, idx) => (
              <div key={step.title} className="group relative">
                {/* Step Number Background */}
                <div className="absolute -top-12 -left-6 text-9xl font-900 text-foreground/[0.03] italic select-none">
                  0{idx + 1}
                </div>

                <div className="relative space-y-6">
                  {/* Icon Node */}
                  <div className={`w-20 h-20 rounded-3xl bg-background border border-foreground/10 flex items-center justify-center text-foreground group-hover:text-primary group-hover:border-primary/50 group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500 shadow-2xl shadow-black/20`}>
                    <Icon name={step.icon as any} size={32} />
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-2xl font-800 uppercase tracking-tighter italic">
                      {step.title}
                    </h4>
                    <p className="text-sm text-foreground/50 leading-relaxed group-hover:text-foreground/70 transition-colors">
                      {step.desc}
                    </p>
                  </div>

                  {/* Timeline Badge */}
                  <div className="pt-6">
                    <span className="px-3 py-1 rounded-md bg-primary/10 border border-primary/20 text-[10px] font-900 text-primary uppercase tracking-[0.2em]">
                      {idx === 0 ? 'Day 1-3' : idx === 1 ? 'Day 4-10' : idx === 2 ? 'Day 11-20' : 'Day 21-30'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Footer */}
        <div className="mt-24 pt-12 border-t border-foreground/5 flex flex-col sm:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 animate-pulse">
              <Icon name="CheckCircleIcon" size={24} />
            </div>
            <p className="text-sm font-700 uppercase tracking-widest text-foreground/60">
              30-Day Transition Guarantee Included
            </p>
          </div>
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('open-assessment'))}
            className="px-10 py-5 bg-white text-black rounded-2xl text-sm font-900 uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl"
          >
            Start Your Onboarding Audit
          </button>
        </div>

      </div>
    </section>
  );
}
