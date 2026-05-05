'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const products = [
  {
    id: 'cyber',
    title: 'Sentinel360',
    category: 'MDR Platform',
    desc: 'Proprietary AI defense platform that unifies EDR, network monitoring, and response in one sleek hub.',
    image: '/futuristic_it_product_1777839913147.png'
  },
  {
    id: 'cloud',
    title: 'CloudFabric',
    category: 'Cloud Engine',
    desc: 'Intelligent provisioning layer that automatically optimizes cloud cost and performance in real-time.',
    image: '/futuristic_it_product_1777839913147.png'
  }
];

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-48 pb-32 overflow-hidden">
        <div className="max-w-[95rem] mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-4xl">
            <span className="text-primary font-800 uppercase tracking-[0.4em] text-[10px] mb-6 block">Our Technologies</span>
            <h1 className="text-7xl sm:text-9xl font-900 tracking-tighter uppercase italic leading-[0.8]">
              Tools For <br />
              <span className="text-white/20">The Next</span> <br />
              Enterprise.
            </h1>
          </div>
        </div>
      </section>

      {/* Modern Product Showcase */}
      <section className="py-24">
        <div className="max-w-[95rem] mx-auto px-4 sm:px-6">
          <div className="space-y-4">
            {products.map((product, i) => (
              <div 
                key={product.id} 
                id={product.id}
                className="group relative h-[600px] rounded-[3rem] overflow-hidden border border-white/5 bg-white/[0.01]"
              >
                <div className={`absolute inset-0 w-full h-full transition-transform duration-1000 group-hover:scale-105 ${i % 2 === 0 ? 'ml-auto w-1/2' : 'mr-auto w-1/2'}`}>
                  <AppImage 
                    src={product.image} 
                    alt={product.title} 
                    fill 
                    className="object-cover opacity-60 group-hover:opacity-80 transition-opacity" 
                  />
                  <div className={`absolute inset-0 bg-gradient-to-${i % 2 === 0 ? 'l' : 'r'} from-transparent via-[#050505] to-[#050505]`} />
                </div>

                <div className={`relative h-full flex flex-col justify-center p-12 sm:p-24 ${i % 2 === 0 ? 'text-left' : 'items-end text-right'}`}>
                  <div className="max-w-xl">
                    <div className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-800 uppercase tracking-[0.2em] mb-6">
                      {product.category}
                    </div>
                    <h2 className="text-5xl sm:text-7xl font-900 text-white tracking-tighter uppercase italic mb-8">
                      {product.title}
                    </h2>
                    <p className="text-xl text-white/50 leading-relaxed font-light mb-10">
                      {product.desc}
                    </p>
                    <button className="flex items-center gap-4 text-white font-900 uppercase tracking-widest text-xs hover:text-primary transition-all group/btn">
                      Technical Documentation
                      <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover/btn:border-primary group-hover/btn:bg-primary group-hover/btn:text-black transition-all">
                        <Icon name="ArrowRightIcon" size={14} />
                      </div>
                    </button>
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
