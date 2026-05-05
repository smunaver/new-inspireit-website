'use client';

import React, { useRef, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const industries = [
{
  name: 'Healthcare',
  tag: 'HIPAA-Compliant IT',
  description: 'Secure patient data, maintain compliance, and keep clinical systems running 24/7.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_13c418621-1770218884054.png",
  alt: 'Hospital corridor with medical equipment, dim blue-toned clinical lighting, dark walls and floors'
},
{
  name: 'Education',
  tag: 'Campus IT Infrastructure',
  description: 'Reliable networks, device management, and cybersecurity for K-12 and universities.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_16f8e624c-1777232917141.png",
  alt: 'University lecture hall with rows of seats, dim overhead lighting, dark wood tones'
},
{
  name: 'Finance',
  tag: 'SOC 2 & Compliance',
  description: 'Protect sensitive financial data with audit-ready security and zero-downtime infrastructure.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ceba5399-1769333400795.png",
  alt: 'Financial trading screens with charts in dark office, low-key moody lighting, deep shadows'
},
{
  name: 'Government',
  tag: 'FedRAMP-Ready',
  description: 'FedRAMP-ready cloud deployments and compliance frameworks for public sector agencies.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1fc2c97a3-1767780939720.png",
  alt: 'Government building exterior at dusk with dramatic dark sky, shadowed architecture'
},
{
  name: 'Retail',
  tag: 'POS & E-commerce IT',
  description: 'Keep your point-of-sale, inventory, and e-commerce platforms running without interruption.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1faeb2d65-1769269818150.png",
  alt: 'Modern retail store interior with low ambient lighting, dark shelving and moody atmosphere'
},
{
  name: 'Manufacturing',
  tag: 'IIoT & OT Security',
  description: 'Secure operational technology, IIoT sensors, and production floor networks against downtime.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f6c2206b-1764642435778.png",
  alt: 'Factory floor with industrial machinery in dim lighting, dark steel surfaces and shadows'
},
{
  name: 'SMBs',
  tag: 'Right-Sized IT',
  description: 'Enterprise-grade IT without enterprise pricing — purpose-built for businesses of 10–200 people.',
  image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  alt: 'Small business office at night with dim desk lighting, dark walls and moody work environment'
}];


export default function IndustriesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll('.reveal-up');
            els.forEach((el) => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef?.current) observer?.observe(sectionRef?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="industries" className="py-20 sm:py-28" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12 sm:mb-16">
          <div className="space-y-3 reveal-up">
            <span className="section-label text-primary">Industries</span>
            <h2 className="text-4xl sm:text-6xl font-800 tracking-tight leading-[0.9] text-foreground">
              Your industry.<br />
              <span className="text-foreground/40">Our expertise.</span>
            </h2>
          </div>
          <div className="hidden sm:flex gap-3 reveal-up delay-1">
            <button
              id="ind-prev"
              className="w-12 h-12 rounded-full border border-foreground/10 flex items-center justify-center text-foreground/50 hover:text-primary hover:border-primary/30 transition-colors"
              aria-label="Previous industry"
              onClick={() => {
                const el = document.getElementById('ind-scroll');
                if (el) el?.scrollBy({ left: -340, behavior: 'smooth' });
              }}>

              <Icon name="ArrowLeftIcon" size={18} />
            </button>
            <button
              id="ind-next"
              className="w-12 h-12 rounded-full border border-foreground/10 flex items-center justify-center text-foreground/50 hover:text-primary hover:border-primary/30 transition-colors"
              aria-label="Next industry"
              onClick={() => {
                const el = document.getElementById('ind-scroll');
                if (el) el?.scrollBy({ left: 340, behavior: 'smooth' });
              }}>

              <Icon name="ArrowRightIcon" size={18} />
            </button>
          </div>
        </div>
      </div>
      {/* Horizontal Scroll Gallery */}
      <div
        id="ind-scroll"
        className="flex gap-5 overflow-x-auto no-scrollbar px-4 sm:px-6 pb-4 snap-x snap-mandatory"
        style={{ paddingLeft: 'max(1rem, calc((100vw - 80rem) / 2 + 1rem))' }}>

        {industries?.map((ind, i) =>
        <div
          key={ind?.name}
          className="snap-gallery-item w-[78vw] sm:w-[36vw] lg:w-[28vw] flex-shrink-0 rounded-[2rem] overflow-hidden relative group cursor-pointer reveal-up"
          style={{ transitionDelay: `${i * 80}ms` }}>

            {/* Image with grayscale reveal */}
            <div className="aspect-[4/5] relative overflow-hidden">
              <AppImage
              src={ind?.image}
              alt={ind?.alt}
              fill
              sizes="(max-width: 640px) 78vw, (max-width: 1024px) 36vw, 28vw"
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out opacity-80 group-hover:opacity-100 group-hover:scale-105" />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />

              {/* Tag pill */}
              <div className="absolute top-4 left-4 bg-background/70 backdrop-blur-sm px-4 py-1.5 rounded-full">
                <p className="text-[10px] uppercase tracking-widest font-700 text-primary">
                  {ind?.tag}
                </p>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-800 tracking-tight text-foreground mb-2">
                  {ind?.name}
                </h3>
                <p className="text-sm text-foreground/60 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {ind?.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>);

}