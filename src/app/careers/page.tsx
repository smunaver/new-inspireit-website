'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const openings = [
  { title: 'Security Architect', loc: 'Remote', type: 'Full-time' },
  { title: 'Cloud Engineer', loc: 'Hybrid', type: 'Full-time' },
  { title: 'Support Specialist', loc: 'Global', type: 'Contract' },
];

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center pt-24 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 w-full h-full opacity-20">
          <AppImage 
            src="/modern_tech_collaboration_1777840220845.png" 
            alt="Collaborative Network" 
            fill
            className="object-cover"
          />
        </div>
        
        <div className="max-w-[95rem] mx-auto px-4 sm:px-6 relative z-10 w-full text-center">
          <div className="max-w-4xl mx-auto">
            <span className="text-primary font-800 uppercase tracking-[0.4em] text-[10px] mb-6 block">Join the Mission</span>
            <h1 className="text-7xl sm:text-9xl font-900 tracking-tighter uppercase italic leading-[0.8]">
              Build The <br />
              <span className="text-white/20">Future Of </span> <br />
              Defensive IT.
            </h1>
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-32">
        <div className="max-w-[95rem] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              { t: 'Radical Autonomy', d: 'We hire experts and get out of their way. Own your projects from start to finish.' },
              { t: 'Global Growth', d: 'Work from anywhere with a culture designed for high-performance remote collaboration.' },
              { t: 'Modern Stack', d: 'No legacy debt. We use the latest cloud-native and AI-assisted tools in every workflow.' },
            ].map((item, i) => (
              <div key={item.t} className="p-12 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:bg-primary/5 hover:border-primary/20 transition-all group">
                <span className="text-4xl font-900 text-white/5 group-hover:text-primary/20 transition-colors italic mb-8 block">0{i+1}</span>
                <h3 className="text-2xl font-900 uppercase italic mb-4 tracking-tight">{item.t}</h3>
                <p className="text-white/50 leading-relaxed font-light">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Board - Minimalist */}
      <section className="py-32 bg-white/[0.01] border-y border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-4xl font-900 uppercase italic tracking-tighter mb-16 text-center">Open Positions</h2>
          <div className="space-y-4">
            {openings.map((job) => (
              <div 
                key={job.title}
                className="group p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-primary/30 flex items-center justify-between transition-all cursor-pointer"
              >
                <div>
                  <h3 className="text-xl font-900 uppercase italic text-white group-hover:text-primary transition-colors">{job.title}</h3>
                  <div className="flex gap-4 mt-2">
                    <span className="text-[10px] font-800 uppercase tracking-widest text-white/30">{job.loc}</span>
                    <span className="text-[10px] font-800 uppercase tracking-widest text-primary">{job.type}</span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all">
                  <Icon name="ArrowUpRightIcon" size={18} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
