'use client';

import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const stats = [
  { value: 40, suffix: '%+', label: 'average IT spend reduction when consolidated under one partner', prefix: '' },
  { value: 270, suffix: '/hr', label: 'average emergency IT cost vs. your flat monthly rate', prefix: '$' },
  { value: 60, suffix: '%', label: 'of breaches target SMBs — most had no managed security in place', prefix: '' },
  { value: 1, suffix: ' in 5', label: 'small businesses hit by ransomware never fully recover', prefix: '' },
];

const painPoints = [
  {
    icon: 'UserGroupIcon',
    title: 'No single owner',
    description: 'Different vendors for different things — no one is truly responsible.',
    color: '#E8FF47',
  },
  {
    icon: 'CurrencyDollarIcon',
    title: 'Overpaying',
    description: 'Too many subscriptions, surprise invoices, and tools nobody uses.',
    color: '#47FFD0',
  },
  {
    icon: 'ExclamationTriangleIcon',
    title: 'Security exposure',
    description: 'Unclear who has access to what. Breaches and data loss feel inevitable.',
    color: '#FF6B6B',
  },
  {
    icon: 'BoltIcon',
    title: 'Always reacting',
    description: 'IT only shows up when something breaks. No prevention, just firefighting.',
    color: '#B47FFF',
  },
  {
    icon: 'PuzzlePieceIcon',
    title: 'Tech got messy',
    description: "Layers of old decisions stacked up. No one can explain the whole picture.",
    color: '#FF9F47',
  },
  {
    icon: 'BriefcaseIcon',
    title: 'Mental overhead',
    description: 'Leaders spending time on technology instead of running their business.',
    color: '#47B4FF',
  },
];

function useCountUp(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [active, target, duration]);
  return count;
}

function StatItem({ stat, active }: { stat: typeof stats[0]; active: boolean }) {
  const count = useCountUp(stat.value, 1400, active);
  return (
    <div className="space-y-2">
      <p className="stat-number">
        {stat.prefix && <span className="text-2xl sm:text-3xl font-500 text-primary/60 mr-1">{stat.prefix}</span>}
        {count}
        <span className="text-primary">{stat.suffix}</span>
      </p>
      <p className="text-xs sm:text-sm text-foreground/40 uppercase tracking-wider leading-relaxed max-w-[200px]">
        {stat.label}
      </p>
    </div>
  );
}

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setActive(true);
          const els = entries[0].target.querySelectorAll('.reveal-up');
          els.forEach((el) => el.classList.add('visible'));
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-4 sm:py-6 px-4 sm:px-6 space-y-5" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Pain Points Grid */}
        <div
          className="rounded-[2.5rem] sm:rounded-[3rem] p-10 sm:p-16 lg:p-20 relative overflow-hidden mb-5"
          style={{
            background: 'linear-gradient(135deg, #111827 0%, #0D1625 50%, #111827 100%)',
            border: '1px solid rgba(232, 255, 71, 0.08)',
          }}
        >
          <div className="relative z-10">
            <div className="space-y-3 mb-12 reveal-up">
              <span className="section-label text-primary">The Cost of Doing Nothing</span>
              <h2 className="text-3xl sm:text-5xl font-800 tracking-tight leading-tight text-foreground">
                Sound familiar?<br />
                <span className="text-foreground/35">You&apos;re not alone.</span>
              </h2>
              <p className="text-base sm:text-lg text-foreground/50 leading-relaxed max-w-xl pt-2">
                Most companies don&apos;t realize how exposed they are — until something breaks.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {painPoints.map((point, i) => (
                <div
                  key={point.title}
                  className="bento-card p-6 flex gap-4 items-start reveal-up"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: `${point.color}14`, border: `1px solid ${point.color}22` }}
                  >
                    <Icon
                      name={point.icon as 'UserGroupIcon'}
                      size={20}
                      style={{ color: point.color } as React.CSSProperties}
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-700 text-foreground mb-1">{point.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{point.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          className="rounded-[2.5rem] sm:rounded-[3rem] p-10 sm:p-16 lg:p-20 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #111827 0%, #0D1625 50%, #111827 100%)',
            border: '1px solid rgba(232, 255, 71, 0.08)',
          }}
        >
          <div
            className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full pointer-events-none opacity-8"
            style={{ background: 'radial-gradient(circle, #E8FF47 0%, transparent 70%)' }}
          />

          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <div className="space-y-3 reveal-up">
                <span className="section-label text-primary">By The Numbers</span>
                <h2 className="text-3xl sm:text-5xl font-800 tracking-tight leading-tight text-foreground">
                  The numbers<br />
                  <span className="text-foreground/35">don&apos;t lie.</span>
                </h2>
              </div>
              <p className="text-base sm:text-lg text-foreground/50 leading-relaxed max-w-md reveal-up delay-1">
                Every day without a managed IT partner is a day of unnecessary cost, risk, and distraction.
              </p>
              <a
                href="#contact"
                className="reveal-up delay-2 inline-flex items-center gap-3 bg-primary text-primary-foreground px-7 py-4 rounded-full text-sm font-700 uppercase tracking-wider hover:bg-primary/90 hover:scale-105 transition-all active:scale-95 shadow-lg shadow-primary/20"
              >
                Get Your Free Assessment
                <Icon name="ArrowRightIcon" size={16} />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:gap-12 reveal-up delay-2">
              {stats.map((stat) => (
                <StatItem key={stat.label} stat={stat} active={active} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}