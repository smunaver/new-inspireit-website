'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const stackCategories = [
  {
    title: 'Firewall',
    icon: 'ShieldCheckIcon',
    items: ['Sophos', 'Fortinet', 'Cisco'],
    description: 'Protecting the network perimeter with AI-driven threat prevention.',
    value: 'Prevents 99.9% of external intrusion attempts.'
  },
  {
    title: 'Switches',
    icon: 'CpuChipIcon',
    items: ['Aruba', 'Enterprise Solutions'],
    description: 'High-speed, low-latency switching for seamless internal data flow.',
    value: 'Ensures zero-bottleneck communication for high-load apps.'
  },
  {
    title: 'MDM',
    icon: 'DevicePhoneMobileIcon',
    items: ['SureMDM', 'Scalefusion'],
    description: 'Centralized control over all company devices, anywhere in the world.',
    value: 'Remote-wipe capabilities for lost/stolen hardware.'
  },
  {
    title: 'Endpoint Security',
    icon: 'LockClosedIcon',
    items: ['SentinelOne', 'CrowdStrike', 'Seqrite'],
    description: 'Advanced protection on the device level (Laptops, Servers).',
    value: 'Stops ransomware in its tracks before data is encrypted.'
  },
  {
    title: 'DLP',
    icon: 'EyeIcon',
    items: ['Netskope', 'Force Point', 'Trellix'],
    description: 'Preventing sensitive company data from leaving your secure network.',
    value: 'Automated detection of sensitive data leaks.'
  },
  {
    title: 'Video Conferencing',
    icon: 'VideoCameraIcon',
    items: ['Polycom', 'Logitech', 'Zoapi'],
    description: 'Premium hardware for crystal-clear hybrid collaboration.',
    value: 'Eliminates audio/video lag for professional board meetings.'
  }
];

const listItems = [
  'Wi-Fi Access Point', 'Email Solutions', 'Email Security', 'Storage Solutions',
  'Cloud Solutions', 'AIDC Solutions', 'HRMS Software', 'CCTV & Biometric',
  'Employee Monitoring', 'Other IT Solutions'
];

export default function TechStackGrid() {
  const [videoOpen, setVideoOpen] = useState(false);
  
  return (
    <div className="w-full bg-white/[0.03] backdrop-blur-md rounded-3xl border border-white/5 p-6 sm:p-8 mt-4 overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Main Categories */}
        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-x-8 gap-y-10">
          {stackCategories.map((cat) => (
            <div key={cat.title} className="space-y-3 group/cat relative">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover/cat:bg-primary group-hover/cat:text-primary-foreground transition-all duration-300">
                  <Icon name={cat.icon as any} size={16} />
                </div>
                <h3 className="text-sm font-800 text-white uppercase tracking-wider">{cat.title}</h3>
              </div>
              <ul className="space-y-1.5 pl-11">
                {cat.items.map((item) => (
                  <li key={item} className="text-[11px] text-white/40 hover:text-primary transition-colors cursor-default flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-white/10" />
                    {item}
                  </li>
                ))}
              </ul>
              
              {/* Business Value Overlay */}
              <div className="absolute left-11 -bottom-4 opacity-0 group-hover/cat:opacity-100 transition-all duration-500 translate-y-2 group-hover/cat:translate-y-0 pointer-events-none z-10">
                <div className="bg-primary px-3 py-2 rounded-lg shadow-xl">
                  <p className="text-[9px] font-900 text-primary-foreground uppercase tracking-wider leading-tight">
                    Value: {cat.value}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Vertical List */}
        <div className="lg:border-l lg:border-white/5 lg:pl-8">
          <h3 className="text-[10px] font-900 text-primary uppercase tracking-[0.3em] mb-6">Unified Solutions</h3>
          <div className="space-y-4">
            {listItems.map((item) => (
              <div key={item} className="flex items-center gap-3 group cursor-default">
                <div className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-primary transition-colors" />
                <span className="text-[11px] font-700 text-white/60 group-hover:text-white transition-colors uppercase tracking-widest">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer with Shiny Video Button */}
      <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-[9px] font-800 text-white/20 uppercase tracking-widest hidden sm:block">Inspireit Portfolio Matrix v1.0</div>
        
        <button
          onClick={() => setVideoOpen(true)}
          className="relative group flex items-center justify-center gap-3 bg-gradient-to-r from-primary/20 to-primary/10 text-primary px-10 py-4 rounded-full text-[13px] font-900 uppercase tracking-[0.2em] transition-all duration-500 shadow-[0_0_30px_rgba(var(--primary),0.2)] hover:shadow-[0_0_50px_rgba(var(--primary),0.5)] border border-primary/40 cursor-pointer w-full sm:w-auto overflow-hidden"
        >
          {/* Animated Glow / Shine */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
          <div className="absolute inset-0 bg-primary/20 rounded-full animate-pulse opacity-50 group-hover:opacity-0 transition-opacity"></div>
          <div className="absolute -inset-1 bg-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="relative z-10 flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/40 group-hover:scale-110 transition-transform duration-300">
            <Icon name="PlayIcon" size={12} className="translate-x-[1px]" />
          </div>
          <span className="relative z-10 font-black">Watch Intro Video</span>
        </button>

        <div className="flex items-center gap-2 hidden sm:flex">
           <div className="w-1.5 h-1.5 rounded-full bg-green-500/50 animate-pulse" />
           <span className="text-[9px] font-800 text-white/30 uppercase tracking-widest">Active Solutions Available</span>
        </div>
      </div>

      {/* Video Modal Popup */}
      {videoOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-lg p-4 sm:p-8 animate-in fade-in duration-300">
          <div className="relative w-full max-w-5xl bg-background rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col">
            
            {/* Header Info */}
            <div className="p-6 sm:p-8 border-b border-white/5 bg-white/5 backdrop-blur-md relative pr-16">
               <h2 className="text-2xl sm:text-3xl font-800 text-foreground tracking-tight mb-2">
                 See Inspireit in <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-400">Action</span>
               </h2>
               <p className="text-sm sm:text-base text-foreground/70 font-400 max-w-2xl">
                 Discover how our cutting-edge IT infrastructure and DevOps solutions drive enterprise transformation and seamless scalability.
               </p>
               
               {/* Close Button */}
               <button 
                 onClick={() => setVideoOpen(false)}
                 className="absolute top-6 right-6 w-12 h-12 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center text-white/80 hover:text-white transition-all border border-white/10 active:scale-90"
               >
                 <Icon name="XMarkIcon" size={24} />
               </button>
            </div>

            {/* Video Player Area */}
            <div className="relative w-full aspect-video bg-black">
              <video 
                src="/inspireit.mp4" 
                autoPlay
                controls 
                playsInline
                className="w-full h-full object-contain"
              >
                Your browser does not support the video tag.
              </video>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
