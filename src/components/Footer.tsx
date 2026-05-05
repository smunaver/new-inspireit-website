import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const footerLinks = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Products', href: '/products' },
  { label: 'IIT-WORKS', href: '/projects' },
  { label: 'Work with us', href: '/careers' },
  { label: 'IIT-FORUM', href: '/blogs' },
];

export default function Footer() {
  return (
    <footer className="bg-background border-t border-white/5 py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 items-center text-center md:text-left">
        {/* Logo & Brand */}
        <div className="space-y-4">
          <Link href="/" className="flex items-center justify-center md:justify-start gap-2.5">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 border border-primary/20">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E8FF47" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground uppercase italic">Inspireit IT</span>
          </Link>
          <p className="text-foreground/40 text-sm max-w-xs mx-auto md:mx-0 leading-relaxed font-light">
            Architecting the future of digital resilience with enterprise-grade IT solutions for the modern business.
          </p>
        </div>

        {/* Links */}
        <nav className="flex flex-col gap-4 text-center md:text-left">
          <h3 className="text-[10px] font-900 text-primary uppercase tracking-[0.3em] mb-2">Navigation</h3>
          <div className="flex flex-wrap justify-center md:justify-start gap-x-8 gap-y-4">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-700 uppercase tracking-widest text-foreground/40 hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>

        {/* Contact/Office Details */}
        <div className="flex flex-col items-center md:items-end gap-6 text-center md:text-right">
          <div className="space-y-3">
            <h3 className="text-[10px] font-900 text-primary uppercase tracking-[0.3em]">Office Location</h3>
            <a 
              href="https://www.google.com/maps/search/Building+No+103,+AECS+Layout,+Sanjay+Nagar,+Bangalore+560094" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block text-xs text-foreground/60 leading-relaxed hover:text-primary transition-colors max-w-[240px]"
            >
              Building No 103, 3rd Floor, Above ICICI Bank,<br />
              AECS Layout, Sanjay Nagar,<br />
              Bangalore-560094, Karnataka.
            </a>
          </div>

          <div className="space-y-2">
            <div className="flex flex-col items-center md:items-end gap-1">
              <div className="flex flex-col items-center md:items-end">
                <a href="tel:+919880471863" className="text-sm font-800 text-foreground hover:text-primary transition-colors">
                  +91 98804 71863
                </a>
                <a href="tel:+919620890999" className="text-sm font-800 text-foreground hover:text-primary transition-colors">
                  +91 96208 90999
                </a>
              </div>
              <a href="mailto:info@inspireit.in" className="text-sm font-800 text-foreground/60 hover:text-primary transition-colors">
                info@inspireit.in
              </a>
            </div>
          </div>

          <p className="text-[10px] font-800 text-foreground/20 uppercase tracking-[0.2em]">
            © 2026 Inspireit IT Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}