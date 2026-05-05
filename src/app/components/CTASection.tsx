'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const nextSteps = [
  {
    num: '01',
    title: 'Free Technology Assessment',
    description: 'We map your current environment — tools, costs, and risks — at no charge.',
    icon: 'MagnifyingGlassIcon',
  },
  {
    num: '02',
    title: 'Custom Proposal',
    description: 'We present a tailored plan with projected savings and a flat monthly rate.',
    icon: 'DocumentTextIcon',
  },
  {
    num: '03',
    title: 'Zero-Downtime Onboarding',
    description: 'We migrate and build your environment carefully, without disrupting your business.',
    icon: 'RocketLaunchIcon',
  },
];

export default function CTASection() {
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
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="py-4 sm:py-6 px-4 sm:px-6 pb-16 sm:pb-20" ref={ref}>
      <div className="max-w-7xl mx-auto space-y-5">

        {/* Next Steps */}
        <div
          className="rounded-[2.5rem] sm:rounded-[3rem] p-10 sm:p-16 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #111827 0%, #0D1625 50%, #111827 100%)',
            border: '1px solid rgba(232, 255, 71, 0.08)',
          }}
        >
          <div className="space-y-3 mb-12 reveal-up">
            <span className="section-label text-primary">What Happens Next</span>
            <h2 className="text-3xl sm:text-5xl font-800 tracking-tight leading-tight text-foreground">
              Three steps to<br />
              <span className="text-foreground/35">a cleaner environment.</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-5">
            {nextSteps.map((step, i) => (
              <div
                key={step.num}
                className="bento-card p-7 relative overflow-hidden group reveal-up"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <span className="process-step-num absolute top-4 right-6 pointer-events-none select-none">
                  {step.num}
                </span>
                <div className="relative z-10 space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center">
                    <Icon name={step.icon as 'MagnifyingGlassIcon'} size={22} className="text-primary" />
                  </div>
                  <h3 className="text-lg font-700 tracking-tight text-foreground leading-tight">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            ))}
          </div>
        </div>

        {/* Main CTA Banner */}
        <div
          className="rounded-[2.5rem] sm:rounded-[3rem] p-10 sm:p-16 lg:p-24 text-center relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #E8FF47 0%, #C8E800 40%, #E8FF47 100%)' }}
        >
          <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-white/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-white/15 blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-8">
            <div className="space-y-3 reveal-up">
              <span
                className="inline-block text-[11px] font-700 uppercase tracking-[0.35em]"
                style={{ color: 'rgba(10,15,30,0.5)' }}
              >
                No Pressure. No Pitch.
              </span>
              <h2
                className="text-4xl sm:text-7xl lg:text-8xl font-800 tracking-tight leading-[0.85] uppercase"
                style={{ color: '#0A0F1E' }}
              >
                Let&apos;s Talk.<br />
                <span style={{ color: 'rgba(10,15,30,0.35)' }}>Just a clear look</span><br />
                <span style={{ color: 'rgba(10,15,30,0.35)' }}>at where you are.</span>
              </h2>
            </div>

            <p
              className="text-base sm:text-xl max-w-2xl mx-auto leading-relaxed reveal-up delay-1 font-light"
              style={{ color: 'rgba(10,15,30,0.65)' }}
            >
              If any of what you heard today sounds familiar — the fragmented vendors, the unclear costs, the quiet risks — we should have a conversation.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 reveal-up delay-2">
              <a
                href="mailto:info@inspireit.in"
                className="flex items-center gap-3 bg-background text-foreground px-8 py-4 rounded-full text-sm font-700 uppercase tracking-wider hover:scale-105 transition-all active:scale-95 shadow-xl"
              >
                Book Free Assessment
                <Icon name="ArrowRightIcon" size={16} />
              </a>
              <a
                href="mailto:info@inspireit.in"
                className="flex items-center gap-3 border-2 border-background/20 text-background px-8 py-4 rounded-full text-sm font-700 uppercase tracking-wider hover:border-background/40 hover:scale-105 transition-all"
              >
                <Icon name="EnvelopeIcon" size={16} />
                info@inspireit.in
              </a>
            </div>

            {/* Trust signals */}
            <div className="flex flex-wrap items-center justify-center gap-6 pt-4 reveal-up delay-3">
              {[
                'Free technology assessment',
                'Custom proposal with savings',
                'Zero-downtime onboarding',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <Icon name="CheckCircleIcon" size={16} style={{ color: 'rgba(10,15,30,0.5)' } as React.CSSProperties} />
                  <span className="text-xs font-600" style={{ color: 'rgba(10,15,30,0.6)' }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}