'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const SOLUTIONS = [
  {
    id: 'firewall',
    title: 'Security Gateway - Firewall',
    subtitle: 'Netsecure / UTM',
    desc: 'Ultra-high-performance virtualized security gateways designed to protect your network perimeter with AI-driven threat prevention.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    href: '/solutions/firewall',
    color: 'from-red-500/20 to-red-500/5',
    accent: 'text-red-400'
  },
  {
    id: 'security',
    title: 'Integrated Security',
    subtitle: 'Endpoint / MDM / DLP',
    desc: 'Unified security stack combining Endpoint Protection, Mobile Device Management, and Data Loss Prevention for full fleet visibility.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    href: '/solutions/security',
    color: 'from-purple-500/20 to-purple-500/5',
    accent: 'text-purple-400'
  },
  {
    id: 'remote-access',
    title: 'Remote Access Solutions',
    subtitle: 'VPN / IoT / Thinlinc',
    desc: 'Military-grade encryption for secure remote access to internal resources, edge devices, and high-performance Linux VDI.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc48?auto=format&fit=crop&w=800&q=80',
    href: '/solutions/remote-access',
    color: 'from-blue-500/20 to-blue-500/5',
    accent: 'text-blue-400'
  },
  {
    id: 'cloud',
    title: 'Managed Cloud Services',
    subtitle: 'AWS / Azure / GCP',
    desc: 'Expert cloud management and optimization across all major hyperscalers, ensuring cost-efficiency and 99.99% uptime.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    href: '/solutions/cloud',
    color: 'from-sky-500/20 to-sky-500/5',
    accent: 'text-sky-400'
  },
  {
    id: 'infrastructure',
    title: 'IT Infrastructure',
    subtitle: 'Managed Infrastructure',
    desc: 'Centralized management for your entire IT estate, ensuring stability, compliance, and automated endpoint patching.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    href: '/solutions/infrastructure',
    color: 'from-slate-500/20 to-slate-500/5',
    accent: 'text-slate-400'
  },
  {
    id: 'productivity',
    title: 'Productivity Suites',
    subtitle: 'Google Workspace',
    desc: 'Seamless migration and setup of Google Workspace with advanced security policies for organizational collaboration.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
    href: '/solutions/productivity',
    color: 'from-green-500/20 to-green-500/5',
    accent: 'text-green-400'
  },
  {
    id: 'networking',
    title: 'Server & Networking',
    subtitle: 'High-Performance Core',
    desc: 'Robust server and networking backbones featuring Aruba and Cisco switching fabric for zero-latency operations.',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80',
    href: '/solutions/networking',
    color: 'from-orange-500/20 to-orange-500/5',
    accent: 'text-orange-400'
  },
  {
    id: 'storage',
    title: 'Storage & Backup',
    subtitle: 'Acronis / Resilience',
    desc: 'Enterprise-grade data protection with Acronis Cyber Backup ensuring your data is restorable and ransomware immune.',
    image: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=800&q=80',
    href: '/solutions/storage',
    color: 'from-teal-500/20 to-teal-500/5',
    accent: 'text-teal-400'
  }
];

export default function SolutionsCatalog() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <div className="w-full space-y-8 mt-12">
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <h3 className="text-xl font-800 text-white uppercase tracking-tighter italic">
          Inspireit IT <span className="text-primary">Core Solutions</span> Stack
        </h3>
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-[10px] font-900 text-white/30 uppercase tracking-widest">Active funnels</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {SOLUTIONS.map((solution) => (
          <Link 
            key={solution.id}
            href={solution.href}
            className={`group relative bg-[#111827] rounded-[2rem] border border-white/5 overflow-hidden hover:border-white/20 transition-all duration-500 hover:-translate-y-2 shadow-2xl flex flex-col`}
          >
            {/* Dynamic Background Glow */}
            <div className={`absolute inset-0 bg-gradient-to-br ${solution.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
            
            {/* Image Section */}
            <div className="relative h-48 w-full overflow-hidden">
              <AppImage 
                src={solution.image}
                alt={solution.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/40 to-transparent" />
              
              {/* Badge */}
              <div className="absolute top-4 left-4 px-3 py-1 bg-black/40 backdrop-blur-md rounded-full border border-white/10">
                <span className={`text-[9px] font-900 ${solution.accent} uppercase tracking-widest`}>{solution.subtitle}</span>
              </div>
            </div>

            {/* Content Section */}
            <div className="p-6 flex-1 flex flex-col space-y-4 relative z-10">
              <h4 className="text-lg font-800 text-white leading-tight group-hover:text-primary transition-colors">
                {solution.title}
              </h4>
              <p className="text-xs text-white/50 leading-relaxed line-clamp-3">
                {solution.desc}
              </p>
              
              <div className="pt-4 mt-auto">
                <div className="w-full flex items-center justify-between bg-white/5 group-hover:bg-primary group-hover:text-primary-foreground px-5 py-3 rounded-xl text-[10px] font-900 uppercase tracking-widest transition-all">
                  Exploration Details
                  <Icon name="ArrowRightIcon" size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>

            {/* Decorative Corner Glow */}
            <div className={`absolute top-0 right-0 w-16 h-16 bg-white/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity`} />
          </Link>
        ))}
      </div>

      {/* Intro Video Button Integrated */}
      <div className="flex justify-center pt-8">
        <button
          onClick={() => setVideoOpen(true)} 
          className="group relative flex items-center gap-4 bg-white/[0.03] border border-white/10 px-8 py-4 rounded-2xl hover:border-primary/50 transition-all active:scale-95"
        >
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20">
            <Icon name="PlayIcon" size={18} fill="currentColor" />
          </div>
          <div className="text-left">
            <p className="text-[10px] font-900 text-primary uppercase tracking-widest">Global Operations</p>
            <p className="text-xs font-700 text-white/60">Watch Tech Stack Showcase</p>
          </div>
        </button>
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
