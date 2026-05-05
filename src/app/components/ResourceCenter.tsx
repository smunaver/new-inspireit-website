'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

export default function ResourceCenter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    
    try {
      const res = await fetch('/api/assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email, 
          type: 'Resource Download',
          resource: 'CEO Cybersecurity Survival Kit v2026'
        }),
      });

      if (res.ok) setStatus('success');
      else setStatus('error');
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section id="resources" className="py-32 relative bg-[#050505] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] opacity-30" />

      <div className="max-w-[95rem] mx-auto px-4 sm:px-6 relative z-10">
        <div className="bg-white/5 border border-white/10 rounded-[3rem] p-8 sm:p-20 relative overflow-hidden backdrop-blur-md">
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Visual Column */}
            <div className="relative order-2 lg:order-1">
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl group">
                <img 
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070" 
                  alt="Cybersecurity Policy Guide"
                  className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                
                <div className="absolute bottom-10 left-10 right-10 space-y-4">
                  <div className="w-16 h-1 rounded-full bg-primary" />
                  <h3 className="text-3xl font-900 uppercase italic tracking-tighter text-white">
                    The 2026 CEO <br />
                    <span className="text-primary">Cybersecurity Toolkit.</span>
                  </h3>
                  <p className="text-sm font-600 text-white/60 uppercase tracking-widest">
                    Standard Edition • 42 Pages • Restricted Access
                  </p>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary rounded-full flex flex-col items-center justify-center text-center p-4 shadow-2xl rotate-12 group-hover:rotate-0 transition-transform duration-500">
                <p className="text-[10px] font-900 text-black uppercase tracking-widest">Limited</p>
                <p className="text-2xl font-900 text-black italic leading-none">FREE</p>
                <p className="text-[10px] font-900 text-black uppercase tracking-widest">Access</p>
              </div>
            </div>

            {/* Content Column */}
            <div className="space-y-10 order-1 lg:order-2">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-900 uppercase tracking-widest">
                  Intelligence Briefing
                </div>
                <h2 className="text-5xl sm:text-7xl font-900 uppercase italic tracking-tighter leading-[0.9] text-white">
                  Knowledge Is <br />
                  <span className="text-white/20">Power.</span>
                </h2>
                <p className="text-xl text-white/50 leading-relaxed">
                  Stop reacting to threats. Start leading. Download our signature policy framework used by 100+ enterprises to secure their culture and their cloud.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  'Employee Acceptable Use Policy Template',
                  'The 5-Step Incident Response Protocol',
                  '2026 AI-Risk Management Framework',
                  'C-Suite Security Dashboard Blueprint'
                ].map((item) => (
                  <div key={item} className="flex items-center gap-4 group">
                    <div className="w-6 h-6 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all">
                      <Icon name="CheckIcon" size={14} />
                    </div>
                    <span className="text-sm font-700 text-white/60 uppercase tracking-widest group-hover:text-white transition-colors">{item}</span>
                  </div>
                ))}
              </div>

              {status === 'success' ? (
                <div className="p-10 bg-primary/10 border border-primary/30 rounded-3xl text-center space-y-4 animate-in fade-in zoom-in duration-500">
                  <Icon name="EnvelopeIcon" size={48} className="text-primary mx-auto" />
                  <h4 className="text-2xl font-900 uppercase italic text-primary">Check Your Inbox!</h4>
                  <p className="text-white/60 text-sm font-700 uppercase tracking-widest">
                    The Toolkit is on its way to your secure terminal.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleDownload} className="relative group">
                  <input 
                    type="email" 
                    required
                    placeholder="Enter Corporate Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-6 text-white text-sm font-600 uppercase tracking-widest placeholder:text-white/20 focus:outline-none focus:border-primary/50 transition-all"
                  />
                  <button 
                    disabled={status === 'loading'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-primary text-black px-8 py-3 rounded-xl text-[10px] font-900 uppercase tracking-widest hover:scale-105 active:scale-95 disabled:opacity-50 transition-all shadow-xl"
                  >
                    {status === 'loading' ? 'Securing Link...' : 'Unlock Survival Kit'}
                  </button>
                </form>
              )}

              <p className="text-[10px] text-white/20 font-700 uppercase tracking-[0.2em]">
                Secure Transmission Guaranteed. No Spam. Enterprise Intelligence Only.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
