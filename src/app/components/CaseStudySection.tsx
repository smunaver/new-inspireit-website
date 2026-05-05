'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const beforeItems = [
  { label: 'IBM DS3400 on-premise storage', sub: 'Aging hardware, constant failure risk' },
  { label: '~$50,000 in physical server costs', sub: 'Capital expense with no flexibility' },
  { label: '$270/hr emergency support fees', sub: 'Unpredictable, panic-driven billing' },
  { label: 'Data spread across silos', sub: 'No clear backup, no documentation' },
];

const afterItems = [
  { label: 'Full migration to Microsoft Azure', sub: 'Scalable, secure cloud environment' },
  { label: 'Flat monthly rate', sub: 'Predictable costs, zero surprises' },
  { label: '40%+ reduction in overall IT spend', sub: 'Guaranteed before signing' },
  { label: 'Zero downtime during migration', sub: 'Business continued without interruption' },
];

export default function CaseStudySection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll('.reveal-up');
            els.forEach((el) => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.1 }
    );
    if (ref?.current) observer?.observe(ref?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section className="py-4 sm:py-6 px-4 sm:px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div
          className="rounded-[2.5rem] sm:rounded-[3rem] p-10 sm:p-16 lg:p-20 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #111827 0%, #0D1625 50%, #111827 100%)',
            border: '1px solid rgba(232, 255, 71, 0.08)',
          }}
        >
          {/* Glow */}
          <div
            className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full pointer-events-none opacity-5"
            style={{ background: 'radial-gradient(circle, #47FFD0 0%, transparent 70%)' }}
          />

          <div className="relative z-10">
            {/* Header */}
            <div className="grid lg:grid-cols-2 gap-12 items-start mb-14">
              <div className="space-y-4 reveal-up">
                <span className="section-label text-primary">Case Study</span>
                <h2 className="text-3xl sm:text-5xl font-800 tracking-tight leading-tight text-foreground">
                  From aging servers<br />
                  <span className="text-foreground/35">to cloud-first clarity.</span>
                </h2>
              </div>
              <div className="space-y-3 reveal-up delay-1">
                <div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-600"
                  style={{ background: 'rgba(71, 255, 208, 0.08)', color: '#47FFD0', border: '1px solid rgba(71, 255, 208, 0.15)' }}
                >
                  <Icon name="BuildingOfficeIcon" size={14} />
                  Accounting Firm · 35 Users
                </div>
                <p className="text-base text-foreground/60 leading-relaxed">
                  Aging on-premise infrastructure, rising costs, and growing data risk. The firm needed a modern foundation — without disrupting their business.
                </p>
              </div>
            </div>

            {/* Before / After */}
            <div className="grid md:grid-cols-2 gap-5">
              {/* Before */}
              <div
                className="rounded-[1.5rem] p-7 sm:p-8 reveal-up delay-1"
                style={{ background: 'rgba(255, 107, 107, 0.04)', border: '1px solid rgba(255, 107, 107, 0.12)' }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                    <Icon name="XMarkIcon" size={16} className="text-red-400" />
                  </div>
                  <span className="text-sm font-700 uppercase tracking-widest text-red-400/70">Before</span>
                </div>
                <ul className="space-y-4">
                  {beforeItems?.map((item) => (
                    <li key={item?.label} className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-400/40 flex-shrink-0 mt-2" />
                      <div>
                        <p className="text-sm font-600 text-foreground/70">{item?.label}</p>
                        <p className="text-xs text-foreground/30 mt-0.5">{item?.sub}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* After */}
              <div
                className="rounded-[1.5rem] p-7 sm:p-8 reveal-up delay-2"
                style={{ background: 'rgba(232, 255, 71, 0.03)', border: '1px solid rgba(232, 255, 71, 0.12)' }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Icon name="CheckIcon" size={16} className="text-primary" />
                  </div>
                  <span className="text-sm font-700 uppercase tracking-widest text-primary/70">After Inspireit IT Solutions</span>
                </div>
                <ul className="space-y-4">
                  {afterItems?.map((item) => (
                    <li key={item?.label} className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/60 flex-shrink-0 mt-2" />
                      <div>
                        <p className="text-sm font-600 text-foreground/80">{item?.label}</p>
                        <p className="text-xs text-foreground/40 mt-0.5">{item?.sub}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Result callout */}
            <div
              className="mt-5 rounded-[1.5rem] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6 reveal-up delay-3"
              style={{ background: 'rgba(232, 255, 71, 0.06)', border: '1px solid rgba(232, 255, 71, 0.15)' }}
            >
              <div className="flex-1">
                <p className="text-lg sm:text-2xl font-800 text-foreground leading-tight">
                  Secure, documented, scalable environment —{' '}
                  <span className="text-primary">delivered with zero downtime.</span>
                </p>
              </div>
              <a
                href="#contact"
                className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-full text-sm font-700 uppercase tracking-wider hover:bg-primary/90 hover:scale-105 transition-all active:scale-95 flex-shrink-0"
              >
                See Your Savings
                <Icon name="ArrowRightIcon" size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
