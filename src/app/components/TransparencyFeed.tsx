'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';

export default function TransparencyFeed() {
  return (
    <section id="transparency" className="py-24 relative bg-background overflow-hidden">
      <div className="max-w-[95rem] mx-auto px-4 sm:px-6">
        
        <div className="bg-foreground text-background rounded-[3rem] overflow-hidden relative shadow-2xl">
          
          {/* Top UI Bar */}
          <div className="px-8 py-4 border-b border-background/10 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                <div className="w-2 h-2 rounded-full bg-yellow-500" />
                <div className="w-2 h-2 rounded-full bg-green-500" />
              </div>
              <p className="text-[10px] font-900 uppercase tracking-widest opacity-40">Live Monitoring Node: Alpha-7</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <p className="text-[10px] font-900 uppercase tracking-widest text-red-500">Live Surveillance</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2">
            
            {/* Cinematic Video Area */}
            <div className="relative group cursor-pointer aspect-video lg:aspect-auto">
              <img 
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070" 
                alt="NOC Monitoring Center"
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
              
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:scale-125 group-hover:bg-primary transition-all duration-500 shadow-2xl">
                  <Icon name="PlayIcon" size={40} className="text-white group-hover:text-black ml-1" />
                </div>
              </div>

              <div className="absolute bottom-10 left-10 p-6 bg-black/40 backdrop-blur-md rounded-2xl border border-white/10 max-w-xs">
                <p className="text-[10px] font-900 uppercase tracking-widest text-primary mb-2">Inside The Lab</p>
                <p className="text-lg font-800 italic leading-tight text-white">The Human Shield Behind Your Digital Infrastructure.</p>
              </div>
            </div>

            {/* Stats & Content Area */}
            <div className="p-10 sm:p-20 space-y-12">
              <div className="space-y-4">
                <h2 className="text-5xl sm:text-7xl font-900 uppercase italic tracking-tighter leading-[0.9]">
                  Total <br />
                  <span className="opacity-20">Transparency.</span>
                </h2>
                <p className="text-xl opacity-50 leading-relaxed">
                  We don&apos;t hide behind ticketing systems. Our Network Operations Center (NOC) is a living, breathing ecosystem of expert engineers watching your back 24/7.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-1">
                  <p className="text-[10px] font-900 uppercase tracking-widest opacity-30">Avg. Response Time</p>
                  <p className="text-4xl font-900 italic tracking-tighter">&lt; 15 Mins</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-900 uppercase tracking-widest opacity-30">Active Engineers</p>
                  <p className="text-4xl font-900 italic tracking-tighter text-primary">42+</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-900 uppercase tracking-widest opacity-30">Weekly Threats Blocked</p>
                  <p className="text-4xl font-900 italic tracking-tighter text-red-500">1.2M+</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-900 uppercase tracking-widest opacity-30">Client Satisfaction</p>
                  <p className="text-4xl font-900 italic tracking-tighter">99.8%</p>
                </div>
              </div>

              <div className="pt-8 flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-primary text-black rounded-xl text-xs font-900 uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl">
                  Watch NOC Virtual Tour
                </button>
                <button 
                   onClick={() => window.dispatchEvent(new CustomEvent('open-assessment', { detail: { startAtBooking: true } }))}
                   className="px-8 py-4 border border-background/20 rounded-xl text-xs font-900 uppercase tracking-widest hover:bg-background/5 transition-all"
                >
                  Meet The Team
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
