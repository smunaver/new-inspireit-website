'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const services = [
  {
    id: 'managed',
    title: 'Managed IT',
    num: '01',
    desc: 'Complete technology lifecycle management. We act as your fractional CTO and full-scale IT department.',
    features: ['Infinite Support', 'LifeCycle Planning', 'Vendor Management'],
    icon: 'CpuChipIcon'
  },
  {
    id: 'cyber',
    title: 'Cybersecurity',
    num: '02',
    desc: 'Elite threat hunting and proactive defense. We build digital fortresses around your most sensitive data.',
    features: ['24/7 MDR', 'Zero Trust', 'Compliance Audits'],
    icon: 'ShieldCheckIcon'
  },
  {
    id: 'cloud',
    title: 'Cloud Systems',
    num: '03',
    desc: 'High-performance cloud architecture designed for scalability, speed, and cost-efficiency.',
    features: ['Migration', 'Hybrid Cloud', 'SaaS Security'],
    icon: 'CloudArrowUpIcon'
  },
  {
    id: 'audit',
    title: 'IT Strategy',
    num: '04',
    desc: 'Strategic consulting to align your technology roadmap with your long-term business goals.',
    features: ['Budgeting', 'Risk Assessment', 'Compliance'],
    icon: 'ChartBarIcon'
  }
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-48 pb-32 overflow-hidden border-b border-white/5">
        <div className="absolute top-0 right-0 w-full h-full opacity-10">
          <AppImage 
            src="/cyber_security_services_1777839723278.png" 
            alt="Services Visual" 
            fill
            className="object-cover"
          />
        </div>
        
        <div className="max-w-[95rem] mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
            <div className="max-w-4xl">
              <span className="text-primary font-800 uppercase tracking-[0.4em] text-[10px] mb-6 block">Our Capabilities</span>
              <h1 className="text-7xl sm:text-9xl font-900 tracking-tighter uppercase italic leading-[0.8]">
                Services <br />
                <span className="text-white/20">Without</span> <br />
                Limits.
              </h1>
            </div>
            <p className="max-w-sm text-lg text-white/50 leading-relaxed font-light mb-4">
              We provide the high-performance backbone for your digital growth, from 24/7 defense to cloud transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Dynamic Services Grid */}
      <section className="py-32 relative">
        <div className="max-w-[95rem] mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((service) => (
              <div 
                key={service.id} 
                id={service.id}
                className="group p-8 sm:p-12 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:border-primary/30 transition-all duration-500 hover:bg-primary/5 flex flex-col min-h-[450px]"
              >
                <div className="flex items-center justify-between mb-12">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <Icon name={service.icon as any} size={32} />
                  </div>
                  <span className="text-4xl font-900 italic text-white/10 group-hover:text-primary/20 transition-colors">{service.num}</span>
                </div>
                
                <h2 className="text-3xl font-900 text-white mb-6 uppercase tracking-tight italic">
                  {service.title}
                </h2>
                
                <p className="text-white/50 text-base mb-10 leading-relaxed font-light">
                  {service.desc}
                </p>

                <div className="mt-auto space-y-3">
                  {service.features.map((f) => (
                    <div key={f} className="flex items-center gap-3 text-[10px] font-900 uppercase tracking-[0.2em] text-white/40 group-hover:text-white/70 transition-colors">
                      <div className="w-1 h-1 rounded-full bg-primary" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action - Modern Dark */}
      <section className="py-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="relative p-12 sm:p-20 rounded-[3rem] bg-white/[0.02] border border-white/10 text-center overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 rounded-full blur-[100px]" />
            <h2 className="text-4xl sm:text-6xl font-900 tracking-tighter uppercase italic text-white mb-10 relative z-10">
              Ready to <br />
              <span className="text-primary italic">Transform</span> <br />
              Your IT?
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
              <a href="/#contact" className="w-full sm:w-auto px-12 py-5 rounded-full bg-primary text-black font-900 uppercase tracking-widest hover:scale-105 active:scale-95 transition-all">
                Request Audit
              </a>
              <a href="/about" className="w-full sm:w-auto px-12 py-5 rounded-full border border-white/20 text-white font-900 uppercase tracking-widest hover:bg-white/5 transition-all">
                Learn Strategy
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
