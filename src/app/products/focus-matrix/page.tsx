'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';
import CTASection from '@/app/components/CTASection';

export default function FocusMatrixProductPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Cinematic Product Hero */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden">
          {/* Animated Background Layers */}
          <div className="absolute inset-0 z-0">
            <AppImage 
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1920&q=80" 
              alt="Cybersecurity interface background" 
              fill 
              className="object-cover opacity-20"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-background/40 to-background" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent" />
          </div>

          {/* Floating UI Elements (Mockup) */}
          <div className="absolute top-1/2 right-[5%] -translate-y-1/2 w-[600px] h-[400px] hidden xl:block animate-float">
             <div className="relative w-full h-full bg-[#111827]/80 backdrop-blur-2xl rounded-[2.5rem] border border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.5)] overflow-hidden p-8">
                <div className="flex items-center justify-between mb-8">
                   <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                   </div>
                   <div className="px-4 py-1.5 bg-primary/20 rounded-full border border-primary/30">
                      <span className="text-[10px] font-900 text-primary uppercase tracking-widest italic">Deep Work Active</span>
                   </div>
                </div>
                <div className="space-y-6">
                   <div className="h-12 w-full bg-white/5 rounded-2xl flex items-center px-6 gap-4">
                      <Icon name="NoSymbolIcon" size={20} className="text-red-400" />
                      <div className="h-2 w-32 bg-white/10 rounded-full" />
                      <span className="ml-auto text-[10px] font-900 text-red-400 uppercase tracking-widest">Blocked</span>
                   </div>
                   <div className="h-12 w-full bg-white/5 rounded-2xl flex items-center px-6 gap-4">
                      <Icon name="NoSymbolIcon" size={20} className="text-red-400" />
                      <div className="h-2 w-48 bg-white/10 rounded-full" />
                      <span className="ml-auto text-[10px] font-900 text-red-400 uppercase tracking-widest">Blocked</span>
                   </div>
                   <div className="pt-8 flex justify-center">
                      <div className="w-48 h-48 rounded-full border-8 border-primary/20 border-t-primary animate-spin-slow flex items-center justify-center">
                         <div className="text-center">
                            <p className="text-4xl font-900 text-white italic tracking-tighter">45:00</p>
                            <p className="text-[9px] font-800 text-white/40 uppercase tracking-widest">Focus Session</p>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>

          <div className="max-w-[95rem] mx-auto px-4 sm:px-6 relative z-10 w-full pt-20">
            <div className="max-w-3xl space-y-8">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] font-900 uppercase tracking-widest animate-pulse">
                New Product Launch / Enterprise Focus
              </div>
              <h1 className="text-7xl sm:text-9xl font-900 uppercase italic tracking-tighter leading-[0.8] mb-4">
                Inspireit<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-400">Focus Matrix</span>
              </h1>
              <p className="text-xl sm:text-2xl text-foreground/60 max-w-2xl font-light leading-relaxed">
                Elite productivity. Zero distractions. The world&apos;s first <span className="text-white font-700">Enterprise Managed Deep-Work Firewall</span> designed for elite teams who refuse to settle for average.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 pt-10">
                <button 
                  onClick={() => window.dispatchEvent(new CustomEvent('open-assessment'))}
                  className="bg-primary text-primary-foreground px-12 py-6 rounded-2xl text-base font-900 uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-[0_20px_50px_rgba(var(--primary),0.3)]"
                >
                  Request Early Access
                </button>
                <div className="flex items-center gap-4 px-8 border-l border-white/10">
                   <div className="text-left">
                      <p className="text-[10px] font-900 text-white/30 uppercase tracking-widest">Target Launch</p>
                      <p className="text-lg font-700 text-white italic tracking-tighter">Q3 2026</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Matrix */}
        <section className="py-40 relative">
          <div className="max-w-[95rem] mx-auto px-4 sm:px-6">
            <div className="text-center mb-32 space-y-4">
               <h2 className="text-4xl sm:text-6xl font-900 uppercase italic tracking-tighter italic">Engineered for <span className="text-primary">Cognitive Edge</span></h2>
               <p className="text-foreground/40 max-w-2xl mx-auto uppercase tracking-widest font-800 text-[10px]">The Science of Managed Productivity</p>
            </div>

            <div className="grid md:grid-cols-3 gap-10">
              {[
                { 
                  title: 'Ghost Blocking', 
                  icon: 'EyeSlashIcon',
                  desc: 'Blocked distractions don\'t show a "Blocked" screen. They mimic browser connection errors, reducing the psychological frustration of restriction.'
                },
                { 
                  title: 'Deep-Work Sync', 
                  icon: 'UserGroupIcon',
                  desc: 'Sync "Focus Hours" across your entire department. Automatically silences internal Slack notifications and blocks social feeds team-wide.'
                },
                { 
                  title: 'Content Integrity', 
                  icon: 'ShieldCheckIcon',
                  desc: 'Uses military-grade system-level filtering. Zero battery impact and works across all browsers without needing buggy extensions.'
                }
              ].map((feature, idx) => (
                <div key={idx} className="group p-12 rounded-[3rem] bg-white/[0.02] border border-white/5 hover:border-primary/20 transition-all duration-500 hover:-translate-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-10 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    <Icon name={feature.icon as any} size={28} />
                  </div>
                  <h3 className="text-3xl font-900 uppercase italic tracking-tighter mb-6">{feature.title}</h3>
                  <p className="text-foreground/50 leading-relaxed text-lg font-light">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="py-40 bg-white/[0.02] border-y border-white/5">
          <div className="max-w-[95rem] mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-24 items-center">
               <div className="space-y-12">
                  <h2 className="text-5xl sm:text-7xl font-900 uppercase italic tracking-tighter leading-tight">
                     Why Standard Blockers <span className="text-red-500">Fail</span> Your Team.
                  </h2>
                  <div className="space-y-8">
                     {[
                        'Standard blockers are easily bypassed with extensions.',
                        'Annoying "Blocked" screens trigger immediate frustration.',
                        'Individual settings lead to inconsistent team productivity.',
                        'Zero analytics on team focus sustainability.'
                     ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-5">
                           <Icon name="XMarkIcon" size={24} className="text-red-500" />
                           <p className="text-lg font-600 text-foreground/60 italic">{item}</p>
                        </div>
                     ))}
                  </div>
               </div>
               <div className="relative aspect-square">
                  <div className="absolute inset-0 bg-primary/10 rounded-full blur-[120px] animate-pulse" />
                  <div className="relative h-full w-full bg-gradient-to-br from-primary/20 to-transparent rounded-[4rem] border border-primary/20 p-12 flex flex-col justify-center items-center text-center">
                     <Icon name="SparklesIcon" size={80} className="text-primary mb-10" />
                     <h3 className="text-4xl font-900 uppercase italic tracking-tighter mb-6">The Matrix Advantage</h3>
                     <p className="text-xl font-light text-foreground/80 leading-relaxed">
                        Centrally managed. Psychologically optimized. Non-intrusive. 
                        Inspireit Focus Matrix transforms your office from a distraction hub into a productivity powerhouse.
                     </p>
                  </div>
               </div>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(-50%) translateX(0); }
          50% { transform: translateY(-55%) translateX(-10px); }
        }
        .animate-float {
          animation: float 10s ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spin 20s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
}
