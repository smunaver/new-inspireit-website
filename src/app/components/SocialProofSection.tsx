'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const testimonials = [
  {
    quote:
      "Inspireit IT Solutions cut our IT spend by over 40% in the first quarter. We went from dreading our monthly IT bill to actually understanding what we\'re paying for.",
    name: 'Marcus Delgado',
    title: 'COO, Meridian Logistics',
    initials: 'MD',
    color: '#E8FF47',
  },
  {
    quote:
      "Our compliance audit used to take weeks of scrambling. With Inspireit IT Solutions managing our security posture, we passed our last audit with zero findings.",
    name: 'Dr. Priya Nair',
    title: 'CIO, Horizon Health Group',
    initials: 'PN',
    color: '#47FFD0',
  },
  {
    quote:
      "After deployment, our technology just runs. We haven't had to think about IT since onboarding. That's exactly what we needed.",
    name: 'Tasha Okonkwo',
    title: 'VP Operations, Brightfield Capital',
    initials: 'TO',
    color: '#B47FFF',
  },
];

const processSteps = [
  {
    num: '01',
    title: 'Discover',
    description:
      'We map your current environment — tools, costs, risks, and gaps. No obligation, no sales pressure. You get a clear picture of where you stand.',
    icon: 'MagnifyingGlassIcon',
  },
  {
    num: '02',
    title: 'Design',
    description:
      'We build a clean, tailored IT plan for your business and size. A custom proposal with projected savings and a flat monthly rate.',
    icon: 'DocumentTextIcon',
  },
  {
    num: '03',
    title: 'Deploy',
    description:
      'We migrate, set up, and secure your full environment with zero downtime. Careful onboarding that never disrupts your business.',
    icon: 'RocketLaunchIcon',
  },
  {
    num: '04',
    title: 'Manage',
    description:
      'We take ongoing responsibility — monitoring, support, updates, security. After deployment, your technology just runs.',
    icon: 'ShieldCheckIcon',
  },
];

const comparison = [
  { old: 'Multiple vendors, no single owner', newWay: 'One partner, full accountability' },
  { old: 'Hourly or emergency billing', newWay: 'Flat rate — no surprises' },
  { old: 'React after things break', newWay: 'Proactive monitoring and prevention' },
  { old: 'Confusing costs and tools', newWay: 'Clear, documented, right-sized' },
  { old: 'Goal: keep you dependent', newWay: 'Goal: clarity and control' },
  { old: 'Not built for AI or modern work', newWay: 'AI-ready foundations, built safely' },
];

export default function SocialProofSection() {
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
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" className="py-20 sm:py-28 px-4 sm:px-6" ref={ref}>
      <div className="max-w-7xl mx-auto space-y-20 sm:space-y-28">

        {/* 4-Step Process */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
            <div className="space-y-3 reveal-up">
              <span className="section-label text-[2.0625rem] text-primary">How It Works</span>
              <h2 className="text-4xl sm:text-6xl font-800 tracking-tight leading-[0.9] text-foreground">
                Four steps.<br />
                <span className="text-foreground/40">Zero downtime.</span>
              </h2>
            </div>
            <p className="text-base text-muted-foreground max-w-xs leading-relaxed reveal-up delay-1">
              After deployment, you only come back to us when something new is being built. Otherwise — your technology just runs.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((step, i) => (
              <div
                key={step.num}
                className="bento-card p-7 sm:p-8 relative overflow-hidden reveal-up group"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <span className="process-step-num absolute top-4 right-6 pointer-events-none select-none">
                  {step.num}
                </span>
                <div className="relative z-10 space-y-5">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center">
                    <Icon name={step.icon as 'MagnifyingGlassIcon'} size={22} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-700 tracking-tight text-foreground leading-tight">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        <div>
          <div className="space-y-3 mb-12 reveal-up">
            <span className="section-label text-primary">The Inspireit IT Solutions Difference</span>
            <h2 className="text-4xl sm:text-6xl font-800 tracking-tight leading-[0.9] text-foreground">
              The old way<br />
              <span className="text-foreground/40">vs. the right way.</span>
            </h2>
          </div>

          <div
            className="rounded-[2.5rem] overflow-hidden reveal-up delay-1"
            style={{ border: '1px solid rgba(232, 255, 71, 0.08)' }}
          >
            {/* Header row */}
            <div className="grid grid-cols-2 bg-foreground/5">
              <div className="px-6 sm:px-10 py-5 border-r border-foreground/5">
                <span className="text-xs font-700 uppercase tracking-widest text-foreground/30">The Old Way</span>
              </div>
              <div className="px-6 sm:px-10 py-5" style={{ background: 'rgba(232, 255, 71, 0.04)' }}>
                <span className="text-xs font-700 uppercase tracking-widest text-primary">Inspireit IT Solutions</span>
              </div>
            </div>

            {comparison.map((row, i) => (
              <div
                key={i}
                className="grid grid-cols-2 border-t"
                style={{ borderColor: 'rgba(255,255,255,0.04)' }}
              >
                <div className="px-6 sm:px-10 py-5 border-r flex items-center gap-3" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
                  <Icon name="XMarkIcon" size={16} className="text-foreground/20 flex-shrink-0" />
                  <span className="text-sm text-foreground/40">{row.old}</span>
                </div>
                <div className="px-6 sm:px-10 py-5 flex items-center gap-3" style={{ background: 'rgba(232, 255, 71, 0.02)' }}>
                  <Icon name="CheckIcon" size={16} className="text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground font-500">{row.newWay}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
            <div className="space-y-3 reveal-up">
              <span className="section-label text-primary">Client Results</span>
              <h2 className="text-4xl sm:text-6xl font-800 tracking-tight leading-[0.9] text-foreground">
                Real savings.<br />
                <span className="text-foreground/40">Real results.</span>
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className="bento-card p-7 sm:p-8 flex flex-col gap-6 reveal-up"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <Icon name="ChatBubbleLeftRightIcon" size={28} style={{ color: t.color, opacity: 0.4 } as React.CSSProperties} />
                <p className="text-base sm:text-lg text-foreground/80 leading-relaxed font-light italic flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-4 pt-4 border-t border-foreground/5">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-800 flex-shrink-0"
                    style={{ background: `${t.color}20`, color: t.color }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-700 text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}