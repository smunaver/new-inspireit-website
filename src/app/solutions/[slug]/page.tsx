'use client';

import React, { use } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';
import CTASection from '@/app/components/CTASection';
import { notFound } from 'next/navigation';

const SOLUTIONS_DATA: Record<string, any> = {
  'firewall': {
    title: 'Security Gateway - Firewall',
    subtitle: 'Enterprise Network Protection',
    heroImage: 'https://img.rocket.new/generatedImages/rocket_gen_img_151a1155e-1772142294976.png',
    desc: 'Deploy ultra-high-performance virtualized security gateways designed to protect your network perimeter with AI-driven threat prevention.',
    features: [
      { title: 'AI-Threat Prevention', desc: 'Real-time analysis of encrypted traffic to stop zero-day attacks before they penetrate.' },
      { title: 'Virtualized Security', desc: 'Scalable cloud-ready firewall instances that grow with your infrastructure demands.' },
      { title: 'Zero Trust Access', desc: 'Granular policy control ensuring only authorized users access sensitive segments.' }
    ],
    benefits: ['Reduce breach risk by 99.9%', 'Lower hardware overhead', 'Compliance ready (HIPAA/SOC2)']
  },
  'security': {
    title: 'Integrated Security',
    subtitle: 'Endpoint & Data Protection',
    heroImage: 'https://img.rocket.new/generatedImages/rocket_gen_img_1f6c2206b-1764642435778.png',
    desc: 'A unified security stack combining Endpoint Protection (EDR), Mobile Device Management (MDM), and Data Loss Prevention (DLP).',
    features: [
      { title: 'EDR/XDR', desc: 'Advanced endpoint detection and response to neutralize ransomware and malicious actors.' },
      { title: 'Full MDM Control', desc: 'Secure and manage every company laptop and mobile device from a single dashboard.' },
      { title: 'Data Loss Prevention', desc: 'Stop sensitive company data from leaving your secure network perimeter.' }
    ],
    benefits: ['Full fleet visibility', 'Remote wipe capabilities', 'Automated incident response']
  },
  'remote-access': {
    title: 'Remote Access Solutions',
    subtitle: 'Secure Connectivity Anywhere',
    heroImage: 'https://img.rocket.new/generatedImages/rocket_gen_img_1fc2c97a3-1767780939720.png',
    desc: 'Seamlessly connect your global workforce with enterprise-grade VPN, IoT tunnels, and Linux remote desktop solutions.',
    features: [
      { title: 'Enterprise VPN', desc: 'Military-grade encryption for secure remote access to internal resources.' },
      { title: 'IoT Secure Edge', desc: 'Hardware-based tunnels for accessing and managing remote edge devices.' },
      { title: 'Linux VDI', desc: 'High-performance Linux remote desktops via ThinLinc for developers and engineers.' }
    ],
    benefits: ['Boost remote productivity', 'Secure edge management', 'Low-latency connectivity']
  },
  'cloud': {
    title: 'Managed Cloud Services',
    subtitle: 'AWS, Azure & Google Cloud',
    heroImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    desc: 'Expert cloud management and optimization across all major hyperscalers, ensuring cost-efficiency and 99.99% uptime.',
    features: [
      { title: 'Cloud Architecture', desc: 'Designing resilient, multi-cloud infrastructures tailored to your scaling needs.' },
      { title: 'Cost Optimization', desc: 'Continuous monitoring to reduce cloud spend while maintaining performance.' },
      { title: '24/7 Monitoring', desc: 'Full-stack observability and incident management for your cloud workloads.' }
    ],
    benefits: ['40% avg cost reduction', 'High availability architecture', 'Expert cloud consulting']
  },
  'infrastructure': {
    title: 'IT Infrastructure',
    subtitle: 'Modern Endpoint Management',
    heroImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc48?auto=format&fit=crop&w=1200&q=80',
    desc: 'Centralized management for your entire IT estate, from servers to endpoints, ensuring stability and compliance.',
    features: [
      { title: 'Endpoint Central', desc: 'Automated patching, software deployment, and asset management for all devices.' },
      { title: 'Server Management', desc: 'Comprehensive monitoring and maintenance for on-prem and hybrid server environments.' },
      { title: 'Network Tuning', desc: 'Optimization of internal data flows for maximum speed and zero bottlenecks.' }
    ],
    benefits: ['Reduced IT ticket volume', '100% patch compliance', 'Simplified asset tracking']
  },
  'productivity': {
    title: 'Productivity Suites',
    subtitle: 'Google Workspace & Collaboration',
    heroImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    desc: 'Scale your team with integrated collaboration tools and secure productivity applications designed for modern work.',
    features: [
      { title: 'Workspace Deployment', desc: 'Seamless migration and setup of Google Workspace for your entire organization.' },
      { title: 'Security Hardening', desc: 'Implementation of advanced security policies for mail, docs, and cloud storage.' },
      { title: 'Admin Management', desc: 'Delegated administration and support to keep your collaboration tools running smoothly.' }
    ],
    benefits: ['Enhanced team collaboration', 'Centralized document control', 'Enterprise-grade email security']
  },
  'networking': {
    title: 'Server & Networking',
    subtitle: 'High-Performance Core Systems',
    heroImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80',
    desc: 'Robust server and networking solutions that form the backbone of your digital enterprise, ensuring zero-latency operations.',
    features: [
      { title: 'Enterprise Switching', desc: 'Implementation of high-speed Aruba and Cisco switching fabric.' },
      { title: 'Core Server Stack', desc: 'Deployment of high-availability server clusters for mission-critical apps.' },
      { title: 'Network Virtualization', desc: 'Software-defined networking (SDN) for flexible and secure data routing.' }
    ],
    benefits: ['Zero-bottleneck data flow', 'Future-proof scalability', 'Mission-critical reliability']
  },
  'storage': {
    title: 'Storage & Backup',
    subtitle: 'Resilient Data Protection',
    heroImage: 'https://img.rocket.new/generatedImages/rocket_gen_img_1f6c2206b-1764642435778.png',
    desc: 'Enterprise-grade backup and storage solutions ensuring your data is always protected, restorable, and highly available.',
    features: [
      { title: 'Acronis Cyber Backup', desc: 'Integrated data protection with automated ransomware protection and AI-based defense.' },
      { title: 'Hybrid Cloud Storage', desc: 'Secure data storage solutions across on-prem and cloud environments.' },
      { title: 'Disaster Recovery', desc: 'Near-instant recovery of mission-critical systems in the event of a failure.' }
    ],
    benefits: ['Zero data loss guarantee', 'Compliance with data laws', 'Ransomware immune storage']
  }
};

export default function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const data = SOLUTIONS_DATA[slug];

  if (!data) return notFound();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative h-[70vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <AppImage 
              src={data.heroImage} 
              alt={data.title} 
              fill 
              className="object-cover opacity-40"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />
          </div>
          
          <div className="max-w-[95rem] mx-auto px-4 sm:px-6 relative z-10 w-full pt-20">
            <div className="max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-900 uppercase tracking-widest">
                Inspireit Solutions / {data.subtitle}
              </div>
              <h1 className="text-6xl sm:text-8xl font-900 uppercase italic tracking-tighter leading-[0.85]">
                {data.title.split(' - ')[0]}<br />
                <span className="text-foreground/20">{data.title.split(' - ')[1] || 'Solution'}</span>
              </h1>
              <p className="text-xl text-foreground/60 max-w-xl font-light">
                {data.desc}
              </p>
              <div className="pt-8">
                <button 
                  onClick={() => window.dispatchEvent(new CustomEvent('open-assessment'))}
                  className="bg-primary text-primary-foreground px-10 py-5 rounded-2xl text-sm font-900 uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-primary/30"
                >
                  Start Your Audit
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-32 border-t border-white/5">
          <div className="max-w-[95rem] mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-3 gap-12">
              {data.features.map((feature: any, idx: number) => (
                <div key={idx} className="p-10 rounded-[2.5rem] bg-white/[0.03] border border-white/5 hover:border-primary/30 transition-all group">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    <Icon name="SparklesIcon" size={24} />
                  </div>
                  <h3 className="text-2xl font-800 uppercase italic tracking-tighter mb-4">{feature.title}</h3>
                  <p className="text-foreground/50 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Strip */}
        <section className="py-24 bg-primary/5 border-y border-white/5">
          <div className="max-w-[95rem] mx-auto px-4 sm:px-6">
            <div className="grid sm:grid-cols-3 gap-12 items-center">
              {data.benefits.map((benefit: string, idx: number) => (
                <div key={idx} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <Icon name="CheckIcon" size={20} />
                  </div>
                  <span className="text-lg font-700 text-foreground/80 uppercase tracking-tight">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
