'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const projects = [
  {
    id: 'enterprise',
    title: 'FinTech HQ Network',
    client: 'Global FinTech',
    desc: 'Deployment of zero-trust architecture and high-availability server clusters for 500+ employees.',
    outcome: '100% Uptime | SOC2 Ready'
  },
  {
    id: 'cloud',
    title: 'Logistics Cloud Sync',
    client: 'LogiPro Global',
    desc: 'Hybrid-cloud migration and real-time data synchronization for a multi-national logistics fleet.',
    outcome: '90% Latency Reduction'
  },
  {
    id: 'security',
    title: 'Medical Data Fortress',
    client: 'HealthShield',
    desc: 'Security hardening and ransomware defense for a growing healthcare provider network.',
    outcome: 'Zero Breaches | HIPAA Compliant'
  }
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-48 pb-32 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 w-full h-full opacity-10">
          <AppImage 
            src="/tech_portfolio_projects_1777840536204.png" 
            alt="Projects Hero" 
            fill
            className="object-cover"
          />
        </div>
        
        <div className="max-w-[95rem] mx-auto px-4 sm:px-6 relative z-10">
          <span className="text-primary font-800 uppercase tracking-[0.4em] text-[10px] mb-6 block text-center">Portfolio</span>
          <h1 className="text-7xl sm:text-9xl font-900 tracking-tighter uppercase italic leading-[0.8] text-center">
            Impact <br />
            <span className="text-white/20">Delivered.</span>
          </h1>
        </div>
      </section>

      {/* Grid Portfolio */}
      <section className="py-24">
        <div className="max-w-[95rem] mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div 
                key={project.id} 
                className="group relative h-[600px] rounded-[3rem] overflow-hidden border border-white/5 bg-white/[0.02] hover:border-primary/20 transition-all duration-500"
              >
                <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
                   <Icon name="BriefcaseIcon" size={300} className="absolute -bottom-20 -right-20 text-white" />
                </div>
                
                <div className="relative h-full p-12 flex flex-col">
                  <div className="text-primary text-[10px] font-800 uppercase tracking-widest mb-4">
                    {project.client}
                  </div>
                  <h2 className="text-4xl font-900 uppercase italic leading-none tracking-tighter mb-8 group-hover:text-primary transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-white/50 text-lg leading-relaxed font-light mb-12">
                    {project.desc}
                  </p>
                  
                  <div className="mt-auto pt-8 border-t border-white/5">
                    <div className="text-[10px] font-800 uppercase tracking-widest text-white/30 mb-2">Outcome</div>
                    <div className="text-sm font-900 text-white italic">{project.outcome}</div>
                  </div>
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
