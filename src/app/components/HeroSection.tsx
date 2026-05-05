'use client';

import React, { useState, useEffect, useCallback } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import CyberThreatMapSection from './CyberThreatMapSection';
import TechStackGrid from './TechStackGrid';
import SolutionsCatalog from './SolutionsCatalog';
import AssessmentTool from './AssessmentTool';
import LiveStatusStrip from './LiveStatusStrip';

const cyclingWords = ['Managed IT.', 'Cloud Infrastructure.', 'Cybersecurity.', 'AI Readiness.'];

export default function HeroSection() {
  const [currentWord, setCurrentWord] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);
  const [isAssessmentOpen, setIsAssessmentOpen] = useState(false);

  const tick = useCallback(() => {
    const full = cyclingWords?.[currentWord];
    if (!isDeleting) {
      if (charIndex < full?.length) {
        setDisplayed(full?.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      } else {
        setTimeout(() => setIsDeleting(true), 1800);
      }
    } else {
      if (charIndex > 0) {
        setDisplayed(full?.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
      } else {
        setIsDeleting(false);
        setCurrentWord((w) => (w + 1) % cyclingWords?.length);
      }
    }
  }, [charIndex, currentWord, isDeleting]);

  useEffect(() => {
    const speed = isDeleting ? 60 : 90;
    const timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, [tick, isDeleting]);

  return (
    <>
    <section className="relative min-h-screen flex items-end pb-20 sm:pb-28 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://img.rocket.new/generatedImages/rocket_gen_img_151a1155e-1772142294976.png"
          alt="Server room with blue lighting showing network infrastructure, dark moody environment with rows of servers"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-transparent" />
      </div>

      {/* Atmospheric glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #E8FF47 0%, transparent 70%)' }}
      />

      {/* Content */}
      <div className="max-w-[95rem] mx-auto px-4 sm:px-6 w-full relative z-10 pt-52 sm:pt-64">
        <div className="grid lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-4 items-start">
          {/* Text Column */}
          <div className="space-y-8 sm:space-y-10 pt-10">
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="section-label text-foreground/50">
                Your Technology Solutions House
              </span>
            </div>

            {/* Headline */}
            <h1 className="hero-title text-foreground uppercase">
              Protect What<br />
              Your Business<br />
              <span className="text-foreground/35">Runs On.</span>
            </h1>

            {/* Subheadline with typewriter */}
            <div className="flex items-center gap-3">
              <span className="text-lg sm:text-2xl font-600 text-primary/80">
                {displayed}
                <span className="cursor-blink text-primary">|</span>
              </span>
            </div>

            {/* Sub */}
            <p className="text-base sm:text-xl text-foreground/60 max-w-xl leading-relaxed font-light">
              One partner. One environment. Everything handled. We design, manage, and protect the technology your business runs on — at a{' '}
              <span className="text-primary font-600">predictable flat rate</span>{' '}
              with zero surprise invoices.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <button
                onClick={() => setIsAssessmentOpen(true)}
                className="flex items-center gap-3 bg-primary text-primary-foreground px-7 py-4 rounded-full text-sm font-700 uppercase tracking-wider hover:bg-primary/90 hover:scale-105 transition-all active:scale-95 shadow-lg shadow-primary/20"
              >
                Free Technology Assessment
                <Icon name="ArrowRightIcon" size={16} />
              </button>
              <a
                href="#services"
                className="flex items-center gap-3 bg-foreground/5 backdrop-blur-sm border border-foreground/10 text-foreground px-7 py-4 rounded-full text-sm font-600 uppercase tracking-wider hover:bg-foreground/10 transition-all"
              >
                See How It Works
                <Icon name="ArrowDownIcon" size={16} />
              </a>
            </div>

            {/* Social proof strip - Oneline optimized */}
            <div className="flex flex-nowrap items-center gap-x-4 sm:gap-x-8 pt-6 border-t border-foreground/5 w-full overflow-x-auto no-scrollbar">
              {[
                { val: '40%+', label: 'avg IT spend reduction' },
                { val: '24/7', label: 'proactive monitoring' },
                { val: '$0', label: 'surprise invoices' },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-2 whitespace-nowrap flex-shrink-0">
                  <span className="text-lg sm:text-xl font-900 text-primary italic tracking-tighter">{stat.val}</span>
                  <span className="text-[9px] sm:text-[10px] text-foreground/40 uppercase tracking-[0.1em] sm:tracking-[0.15em] font-800">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Content Column - Modern Solutions Catalog */}
          <div className="w-full lg:-mt-8 flex flex-col items-center">
            <SolutionsCatalog />
          </div>
        </div>
      </div>
    </section>
    <LiveStatusStrip />
    <AssessmentTool isOpen={isAssessmentOpen} onClose={() => setIsAssessmentOpen(false)} />
    </>
  );
}