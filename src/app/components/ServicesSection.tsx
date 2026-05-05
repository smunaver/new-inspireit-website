'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

/*
BENTO GRID AUDIT:
Array has 4 cards: [ManagedIT, CloudModernization, Cybersecurity, SMBAutomation]

3-col grid (lg):
Row 1: [col-1+2: ManagedIT cs-2 rs-1] [col-3: CloudModernization cs-1 rs-2]
Row 2: [col-1: Cybersecurity cs-1 rs-1] [col-2: SMBAutomation cs-1 rs-1] [col-3: occupied↑]

Placed 4/4 cards ✓
*/

const services = [
  {
    id: 'foundation',
    icon: 'ComputerDesktopIcon',
    label: '01 / Foundation',
    title: 'Foundation IT Systems',
    description:
      'Computers, laptops, and office systems fully managed. Email, identity, and access control locked down. Software installation and licensing handled — so your team always has the right tools.',
    outcome: 'One partner owns your entire IT environment',
    accent: '#E8FF47',
    span: 'lg:col-span-2',
    tall: false,
  },
  {
    id: 'cloud',
    icon: 'CloudArrowUpIcon',
    label: '02 / Cloud',
    title: 'Cloud & Connectivity',
    description:
      'Cloud setup built for remote and hybrid work. Network and Wi-Fi infrastructure designed for reliability. Server management and monitoring so your systems stay online — always.',
    outcome: '40%+ reduction in overall IT spend',
    accent: '#47FFD0',
    span: 'lg:col-span-1 lg:row-span-2',
    tall: true,
  },
  {
    id: 'security',
    icon: 'ShieldCheckIcon',
    label: '03 / Security',
    title: 'Security & Data',
    description:
      'Cybersecurity and threat monitoring running continuously. Data backup and recovery so nothing is ever lost. Compliance-ready configurations for your industry.',
    outcome: 'Proactive threat monitoring, not reactive firefighting',
    accent: '#FF6B6B',
    span: 'lg:col-span-1',
    tall: false,
  },
  {
    id: 'growth',
    icon: 'RocketLaunchIcon',
    label: '04 / Growth',
    title: 'Growth & Strategy',
    description:
      '24/7 IT support when you need it. Technology planning and advisory to keep you ahead. AI and modernization readiness — we build clean foundations that safely support modern tools.',
    outcome: 'AI-ready infrastructure, built safely',
    accent: '#B47FFF',
    span: 'lg:col-span-1',
    tall: false,
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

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
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="py-20 sm:py-28 px-4 sm:px-6" ref={sectionRef}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12 sm:mb-16">
          <div className="space-y-3 reveal-up">
            <span className="section-label text-primary">What We Manage</span>
            <h2 className="text-4xl sm:text-6xl font-800 tracking-tight leading-[0.9] text-foreground">
              Full environment.<br />
              <span className="text-foreground/40">Not just pieces.</span>
            </h2>
          </div>
          <p className="text-base text-muted-foreground max-w-xs leading-relaxed reveal-up delay-1">
            We manage the full IT environment — devices, cloud, security, and strategy — under one flat monthly rate.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {services.map((svc, i) => {
            const [isExpanded, setIsExpanded] = React.useState(false);

            return (
              <div
                key={svc.id}
                onClick={() => setIsExpanded(!isExpanded)}
                className={`bento-card p-6 sm:p-8 flex flex-col group cursor-pointer reveal-up delay-${i + 1} ${svc.span} ${isExpanded ? 'ring-2 ring-primary bg-primary/[0.03]' : ''} transition-all duration-500`}
              >
                {/* Icon + Label */}
                <div className="flex items-center justify-between mb-6">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                    style={{ background: `${svc.accent}14`, border: `1px solid ${svc.accent}22` }}
                  >
                    <Icon
                      name={svc.icon as 'ServerStackIcon'}
                      size={22}
                      className="transition-colors"
                      style={{ color: svc.accent } as React.CSSProperties}
                    />
                  </div>
                  <span className="section-label text-muted-foreground">{svc.label}</span>
                </div>

                {/* Title */}
                <h3
                  className={`font-700 tracking-tight text-foreground mb-3 leading-tight ${
                    svc.tall ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                  }`}
                >
                  {svc.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {svc.description}
                </p>

                {/* Interactive Detail Reveal */}
                {isExpanded && (
                  <div className="mb-6 p-4 rounded-2xl bg-white/[0.03] border border-white/5 animate-in slide-in-from-top-2 fade-in duration-300">
                    <h4 className="text-[10px] font-900 uppercase tracking-widest text-primary mb-3">Technical Breakdown</h4>
                    <ul className="space-y-2">
                      {[
                        "Enterprise-grade service level agreements",
                        "Redundant hardware configurations",
                        "Automated security patching cycles",
                        "Quarterly technology reviews"
                      ].map((detail, idx) => (
                        <li key={idx} className="text-xs text-foreground/60 flex items-center gap-2">
                          <div className="w-1 h-1 rounded-full bg-primary" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-auto pt-6 border-t border-foreground/5 flex items-center justify-between">
                  {/* Outcome pill */}
                  <div
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-600"
                    style={{
                      background: `${svc.accent}12`,
                      color: svc.accent,
                      border: `1px solid ${svc.accent}20`,
                    }}
                  >
                    <div
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: svc.accent }}
                    />
                    {svc.outcome}
                  </div>

                  <div className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    <Icon name={isExpanded ? 'MinusCircleIcon' : 'PlusCircleIcon'} size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}