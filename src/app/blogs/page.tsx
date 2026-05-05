'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const posts = [
  {
    title: 'Defensive AI: The New Frontier',
    date: 'OCT 24',
    cat: 'Security',
    desc: 'How machine learning is predicting and blocking zero-day attacks before they happen.'
  },
  {
    title: 'Cloud Waste: 45% Cost Trap',
    date: 'OCT 20',
    cat: 'Infrastructure',
    desc: 'Real-world data on why most SMBs are overpaying for their cloud infrastructure.'
  },
  {
    title: 'The End of Passwords?',
    date: 'OCT 15',
    cat: 'Cybersecurity',
    desc: 'Biometric and token-based authentication strategies for modern enterprise networks.'
  }
];

export default function BlogsPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-48 pb-32 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 w-full h-full opacity-10">
          <AppImage 
            src="/cyber_security_services_1777839723278.png" 
            alt="Blogs Hero" 
            fill
            className="object-cover"
          />
        </div>
        
        <div className="max-w-[95rem] mx-auto px-4 sm:px-6 relative z-10 text-center">
          <span className="text-primary font-800 uppercase tracking-[0.4em] text-[10px] mb-6 block">The Lab</span>
          <h1 className="text-7xl sm:text-9xl font-900 tracking-tighter uppercase italic leading-[0.8]">
            Digital <br />
            <span className="text-white/20">Insights.</span>
          </h1>
        </div>
      </section>

      {/* Blog Feed */}
      <section className="py-24">
        <div className="max-w-[95rem] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-3 gap-4">
            {posts.map((post) => (
              <div 
                key={post.title} 
                className="group relative p-12 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:border-primary/30 transition-all duration-500 hover:bg-primary/5 cursor-pointer min-h-[400px] flex flex-col"
              >
                <div className="flex items-center justify-between mb-8">
                   <span className="text-primary text-[10px] font-900 uppercase tracking-[0.2em]">{post.cat}</span>
                   <span className="text-white/20 text-[10px] font-800 uppercase tracking-widest">{post.date}</span>
                </div>
                
                <h2 className="text-3xl font-900 uppercase italic tracking-tighter leading-none mb-6 group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                
                <p className="text-white/50 leading-relaxed font-light mb-12">
                  {post.desc}
                </p>
                
                <div className="mt-auto flex items-center gap-4 text-white font-900 uppercase tracking-widest text-[10px]">
                  Read Insight
                  <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all">
                    <Icon name="ArrowRightIcon" size={14} />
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
