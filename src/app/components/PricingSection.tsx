'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const tiers = [
  {
    name: 'Foundation',
    tag: 'Small teams',
    users: '1–20 users',
    description: 'Everything you need to run a clean, secure IT environment from day one.',
    features: [
      'Core device & email management',
      'Cloud setup & monitoring',
      'Cybersecurity essentials',
      '24/7 support access',
    ],
    cta: 'Get Custom Quote',
    popular: false,
    accent: '#47FFD0',
  },
  {
    name: 'Growth',
    tag: 'Most Popular',
    users: '20–75 users',
    description: 'Advanced infrastructure and compliance for scaling businesses that need more.',
    features: [
      'Everything in Foundation',
      'Advanced cloud infrastructure',
      'Compliance-ready security',
      'IT planning & advisory',
    ],
    cta: 'Get Custom Quote',
    popular: true,
    accent: '#E8FF47',
  },
  {
    name: 'Enterprise',
    tag: 'Complex environments',
    users: '75+ users',
    description: 'Custom builds, AI readiness, and dedicated management for complex environments.',
    features: [
      'Everything in Growth',
      'Custom migrations & builds',
      'AI readiness & automation',
      'Dedicated account management',
    ],
    cta: 'Talk to Us',
    popular: false,
    accent: '#B47FFF',
  },
];

export default function PricingSection() {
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
    <section id="pricing" className="py-20 sm:py-28 px-4 sm:px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-6 sm:mb-10">
          <div className="space-y-3 reveal-up">
            <span className="section-label text-primary">Pricing</span>
            <h2 className="text-4xl sm:text-6xl font-800 tracking-tight leading-[0.9] text-foreground">
              Flat rate.<br />
              <span className="text-foreground/40">No surprises.</span>
            </h2>
          </div>
          <p className="text-base text-muted-foreground max-w-xs leading-relaxed reveal-up delay-1">
            No hourly rates. No surprise invoices. No dependency. Every plan guarantees at least 40% reduction in your current IT spend.
          </p>
        </div>

        {/* Guarantee banner */}
        <div
          className="flex items-center gap-4 px-6 py-4 rounded-2xl mb-10 reveal-up delay-1"
          style={{ background: 'rgba(232, 255, 71, 0.06)', border: '1px solid rgba(232, 255, 71, 0.15)' }}
        >
          <Icon name="ShieldCheckIcon" size={20} className="text-primary flex-shrink-0" />
          <p className="text-sm text-foreground/70">
            <span className="text-primary font-700">40%+ cost reduction guaranteed</span> — we compare your current IT spend and show you the savings before you sign anything.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {tiers.map((tier, i) => (
            <div
              key={tier.name}
              className={`bento-card p-7 sm:p-8 flex flex-col relative overflow-hidden reveal-up`}
              style={{
                transitionDelay: `${i * 120}ms`,
                ...(tier.popular
                  ? { border: `1px solid ${tier.accent}30`, background: `rgba(232, 255, 71, 0.03)` }
                  : {}),
              }}
            >
              {tier.popular && (
                <div
                  className="absolute top-0 right-0 px-4 py-1.5 text-[10px] font-700 uppercase tracking-widest rounded-bl-2xl"
                  style={{ background: tier.accent, color: '#0A0F1E' }}
                >
                  Most Popular
                </div>
              )}

              {/* Tier header */}
              <div className="mb-6">
                <div
                  className="inline-block px-3 py-1 rounded-full text-[10px] font-700 uppercase tracking-widest mb-3"
                  style={{ background: `${tier.accent}14`, color: tier.accent }}
                >
                  {tier.users}
                </div>
                <h3 className="text-2xl sm:text-3xl font-800 tracking-tight text-foreground mb-1">
                  {tier.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{tier.description}</p>
              </div>

              {/* Price placeholder */}
              <div className="mb-6 pb-6 border-b border-foreground/5">
                <p className="text-3xl font-800 text-foreground">
                  Custom
                  <span className="text-sm font-400 text-muted-foreground ml-2">/ flat monthly rate</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">Based on your environment size & needs</p>
              </div>

              {/* Features */}
              <ul className="space-y-3 flex-1 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Icon
                      name="CheckCircleIcon"
                      size={16}
                      className="flex-shrink-0 mt-0.5"
                      style={{ color: tier.accent } as React.CSSProperties}
                    />
                    <span className="text-sm text-foreground/70">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full text-sm font-700 uppercase tracking-wider transition-all hover:scale-105 active:scale-95"
                style={
                  tier.popular
                    ? { background: tier.accent, color: '#0A0F1E' }
                    : {
                        background: `${tier.accent}12`,
                        color: tier.accent,
                        border: `1px solid ${tier.accent}20`,
                      }
                }
              >
                {tier.cta}
                <Icon name="ArrowRightIcon" size={14} />
              </a>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-xs text-foreground/30 mt-8 reveal-up delay-3">
          All plans include free technology assessment · custom proposal · zero-downtime onboarding
        </p>
      </div>
    </section>
  );
}
