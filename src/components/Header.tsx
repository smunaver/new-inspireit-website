'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';

const navLinks = [
  { label: 'HOME', href: '/' },
  { 
    label: 'SOLUTIONS', 
    href: '#solutions',
    dropdown: [
      { label: 'Security Gateway - Firewall', href: '/solutions/firewall' },
      { label: 'Integrated Security', href: '/solutions/security' },
      { label: 'Remote Access', href: '/solutions/remote-access' },
      { label: 'Managed Cloud', href: '/solutions/cloud' },
      { label: 'IT Infrastructure', href: '/solutions/infrastructure' },
      { label: 'Productivity Suites', href: '/solutions/productivity' },
      { label: 'Server & Networking', href: '/solutions/networking' },
      { label: 'Storage & Backup', href: '/solutions/storage' },
      { label: '---', href: '#' },
      { label: '🚀 Inspireit Focus Matrix', href: '/products/focus-matrix' },
    ]
  },
  { label: 'DOWNTIME COST', href: '#downtime' },
  { label: 'PARTNERSHIP', href: '#partnership' },
  { label: 'COMPLIANCE', href: '#compliance' },
  { label: 'LIVE FEED', href: '#transparency' },
  { label: 'RESOURCES', href: '#resources' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-background/80 backdrop-blur-xl border-b border-white/5 py-3' 
            : 'bg-black/20 backdrop-blur-sm py-6'
        }`}
      >
        <div className="max-w-[95rem] mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Original Logo Style */}
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="Inspireit IT Solutions Home">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#E8FF47"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              Inspireit IT Solutions
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => (
              <div key={link.label} className="relative group/item">
                <Link
                  href={link.href}
                  className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-700 uppercase tracking-widest transition-all duration-300 group/link ${
                    pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
                      ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                      : 'text-white/90 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {link.label}
                  {link.dropdown && (
                    <Icon name="ChevronDownIcon" size={10} className="opacity-30 group-hover/item:rotate-180 transition-transform duration-300" />
                  )}
                </Link>
                
                {/* Dropdown Menu */}
                {link.dropdown && (
                  <div className="absolute top-full left-0 pt-4 opacity-0 translate-y-2 pointer-events-none group-hover/item:opacity-100 group-hover/item:translate-y-0 group-hover/item:pointer-events-auto transition-all duration-300 z-[100]">
                    <div className="bg-[#111827] border border-white/10 p-3 min-w-[280px] rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl">
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          className="flex items-center px-5 py-3 rounded-xl text-[11px] font-800 uppercase tracking-widest text-foreground/50 hover:bg-primary hover:text-primary-foreground transition-all"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => {
                window.dispatchEvent(new CustomEvent('open-assessment', { detail: { startAtBooking: true } }));
              }}
              className="group relative flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full text-[12px] font-900 uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/30 overflow-hidden"
            >
              {/* Flashing Pulse Effect */}
              <span className="absolute inset-0 bg-white/40 animate-ping opacity-0 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
              
              <div className="relative flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                </span>
                Book Free Call Now
              </div>
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden w-11 h-11 flex items-center justify-center rounded-full border border-white/10 text-foreground"
          >
            <Icon name={menuOpen ? 'XMarkIcon' : 'Bars3Icon'} size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-[60] bg-background/95 backdrop-blur-2xl transition-all duration-500 lg:hidden ${
        menuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex items-center justify-between mb-12">
            <Link href="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E8FF47" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground">Inspireit IT Solutions</span>
            </Link>
            <button onClick={() => setMenuOpen(false)} className="w-11 h-11 flex items-center justify-center rounded-full bg-white/5 text-foreground">
              <Icon name="XMarkIcon" size={24} />
            </button>
          </div>
          
          <nav className="flex flex-col gap-2 overflow-y-auto">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-4xl font-800 tracking-tight text-foreground/70 hover:text-primary py-3 transition-colors uppercase"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          
          <div className="mt-auto pt-10 space-y-4">
            <button
              onClick={() => {
                setMenuOpen(false);
                window.dispatchEvent(new CustomEvent('open-assessment', { detail: { startAtBooking: true } }));
              }}
              className="flex items-center justify-center w-full bg-primary text-primary-foreground py-5 rounded-2xl text-lg font-900 uppercase tracking-widest relative overflow-hidden"
            >
              <span className="relative flex h-3 w-3 mr-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
              </span>
              Book Free Call Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
}