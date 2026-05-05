'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

const METRICS = [
  { label: "Nodes Managed", value: "1,428", icon: "ServerStackIcon", color: "#E8FF47" },
  { label: "Network Uptime", value: "99.99%", icon: "SignalIcon", color: "#47FFD0" },
  { label: "Threats Neutralized (24h)", value: "342", icon: "ShieldCheckIcon", color: "#FF6B6B" },
  { label: "Avg Response Time", value: "4m 12s", icon: "ClockIcon", color: "#B47FFF" },
  { label: "Global Monitoring", value: "ACTIVE", icon: "GlobeAltIcon", color: "#E8FF47" },
];

export default function LiveStatusStrip() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset((prev) => (prev + 1) % (METRICS.length * 300));
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-background border-y border-foreground/5 py-4 overflow-hidden relative group">
      {/* Gloss Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 pointer-events-none" />
      
      <div 
        className="flex items-center gap-16 whitespace-nowrap"
        style={{ transform: `translateX(-${offset}px)` }}
      >
        {[...METRICS, ...METRICS, ...METRICS].map((m, i) => (
          <div key={i} className="flex items-center gap-4 group/item">
            <div 
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: m.color, boxShadow: `0 0 10px ${m.color}` }}
            />
            <div className="flex flex-col">
              <span className="text-[10px] font-900 text-foreground/30 uppercase tracking-[0.2em]">{m.label}</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-800 text-foreground uppercase italic tracking-tighter">{m.value}</span>
                <Icon name={m.icon as any} size={14} style={{ color: m.color }} className="opacity-50" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
