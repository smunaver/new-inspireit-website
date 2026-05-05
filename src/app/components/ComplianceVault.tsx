'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';

const COMPLIANCE_ITEMS = [
  { name: 'HIPAA', industry: 'Healthcare', status: 98, color: 'bg-blue-500' },
  { name: 'SOC 2 TYPE II', industry: 'SaaS / Data', status: 95, color: 'bg-purple-500' },
  { name: 'ISO 27001', industry: 'Enterprise', status: 92, color: 'bg-primary' },
  { name: 'GDPR', industry: 'E-commerce', status: 100, color: 'bg-green-500' },
  { name: 'NIST CSF', industry: 'Government', status: 88, color: 'bg-orange-500' },
];

export default function ComplianceVault() {
  return (
    <section id="compliance" className="py-24 relative overflow-hidden bg-background border-y border-foreground/5">
      <div className="max-w-[95rem] mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-20 items-center">
          
          {/* Header Area */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 text-[10px] font-900 uppercase tracking-widest">
              Live Readiness Feed
            </div>
            <h2 className="text-5xl sm:text-7xl font-900 uppercase italic tracking-tighter leading-[0.9]">
              The Compliance <span className="text-foreground/30">Vault.</span>
            </h2>
            <p className="text-xl text-foreground/40 leading-relaxed max-w-lg">
              We don&apos;t just fix IT — we secure your legal license to operate. Our infrastructure is pre-mapped to global compliance frameworks.
            </p>
            
            <div className="pt-8 grid grid-cols-2 gap-4">
              <div className="p-6 bg-foreground/[0.02] border border-foreground/5 rounded-3xl space-y-2">
                <Icon name="ShieldCheckIcon" size={24} className="text-primary" />
                <p className="text-xs font-800 text-foreground/30 uppercase tracking-widest">Audit Ready</p>
                <p className="text-2xl font-900 italic text-foreground">365/24/7</p>
              </div>
              <div className="p-6 bg-foreground/[0.02] border border-foreground/5 rounded-3xl space-y-2">
                <Icon name="LockClosedIcon" size={24} className="text-primary" />
                <p className="text-xs font-800 text-foreground/30 uppercase tracking-widest">Encryption</p>
                <p className="text-2xl font-900 italic text-foreground">Military</p>
              </div>
            </div>
          </div>

          {/* Compliance Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPLIANCE_ITEMS.map((item) => (
              <div key={item.name} className="group p-8 bg-foreground/[0.03] border border-foreground/5 rounded-[2rem] hover:bg-foreground/[0.05] hover:border-primary/30 transition-all duration-500 relative overflow-hidden">
                <div className="relative z-10 space-y-6">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-900 uppercase tracking-widest text-foreground/30">{item.industry}</span>
                    <Icon name="CheckCircleIcon" size={20} className="text-green-500" />
                  </div>
                  
                  <div>
                    <h4 className="text-3xl font-900 italic tracking-tighter text-foreground group-hover:text-primary transition-colors">{item.name}</h4>
                    <div className="mt-4 space-y-2">
                      <div className="flex justify-between text-[10px] font-800 uppercase tracking-widest">
                        <span className="text-foreground/40">Readiness Score</span>
                        <span className="text-foreground">{item.status}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-foreground/10 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${item.color} transition-all duration-1000 delay-300`} 
                          style={{ width: `${item.status}%` }} 
                        />
                      </div>
                    </div>
                  </div>

                  <button className="text-[10px] font-900 uppercase tracking-[0.2em] text-foreground/20 group-hover:text-primary transition-colors flex items-center gap-2">
                    Request Framework Specs
                    <Icon name="ArrowRightIcon" size={12} />
                  </button>
                </div>

                {/* Subtle Background Icon */}
                <div className="absolute -bottom-4 -right-4 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity">
                  <Icon name="ShieldExclamationIcon" size={120} />
                </div>
              </div>
            ))}

            {/* CTA Box */}
            <div className="p-8 bg-primary rounded-[2rem] flex flex-col justify-center items-center text-center space-y-6 shadow-2xl shadow-primary/20">
              <h4 className="text-2xl font-900 uppercase italic tracking-tighter text-black leading-none">Need Custom Compliance?</h4>
              <p className="text-xs font-700 text-black/60 uppercase tracking-widest leading-relaxed">
                We design bespoke frameworks for high-regulated sectors.
              </p>
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('open-assessment', { detail: { startAtBooking: true } }))}
                className="bg-black text-white px-6 py-3 rounded-xl text-[10px] font-900 uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl"
              >
                Book Expert Call
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
