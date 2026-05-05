'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-primary selection:text-black">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden">
        {/* Background Image with Mask */}
        <div className="absolute top-0 right-0 w-2/3 h-full opacity-40">
          <AppImage 
            src="/tech_architecture_about_1777839703667.png" 
            alt="Futuristic Architecture" 
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#050505] to-[#050505]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
        </div>

        <div className="max-w-[95rem] mx-auto px-4 sm:px-6 relative z-10 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] font-800 uppercase tracking-[0.3em] text-white/70">The Foundation</span>
            </div>
            
            <h1 className="text-6xl sm:text-8xl font-900 tracking-tighter leading-[0.9] uppercase italic mb-10">
              Defining the <br />
              <span className="text-primary italic">Standard</span> of <br />
              IT Resilience.
            </h1>
            
            <p className="text-xl text-white/50 leading-relaxed font-light max-w-xl mb-12">
              Inspireit is a next-generation IT consultancy focused on high-performance infrastructure and unshakeable digital defense.
            </p>

            <div className="flex flex-wrap gap-12">
              {[
                { val: '2018', label: 'Founded' },
                { val: '500+', label: 'Nodes Managed' },
                { val: '99.9%', label: 'SLA Success' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-900 text-white mb-1 uppercase tracking-tight">{stat.val}</div>
                  <div className="text-[10px] font-800 uppercase tracking-widest text-white/30">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section - Glass Cards */}
      <section className="py-32 relative">
        <div className="max-w-[95rem] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/20 rounded-full blur-[120px]" />
              <h2 className="text-4xl sm:text-6xl font-900 tracking-tighter uppercase italic mb-8">
                We Build <br />
                <span className="text-white/20">The Invisible </span> <br />
                Architecture.
              </h2>
              <p className="text-lg text-white/60 leading-relaxed font-light mb-10">
                Technology should be silent, reliable, and invisible. We design systems that allow your team to focus on innovation while we handle the complexity of the digital layer.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  'Zero-Trust DNA',
                  'Cloud-Native First',
                  'Predictable Scaling',
                  'AI-Assisted Defense'
                ].map((item) => (
                  <div key={item} className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-xs font-800 uppercase tracking-widest text-white/80">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-primary/20 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 glass-morphism">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
                <div className="p-12 h-full flex flex-col justify-between">
                  <Icon name="CubeIcon" size={48} className="text-primary" />
                  <blockquote className="text-3xl sm:text-4xl font-light italic leading-tight text-white/90">
                    "Our goal is simple: to make technology so seamless that it becomes a competitive advantage, not a maintenance burden."
                  </blockquote>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/30" />
                    <div>
                      <div className="text-sm font-900 uppercase tracking-widest">Director of Strategy</div>
                      <div className="text-[10px] text-white/40 uppercase tracking-widest">Inspireit IT Solutions</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
