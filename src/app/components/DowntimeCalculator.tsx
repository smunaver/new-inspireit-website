'use client';

import React, { useState, useMemo } from 'react';
import Icon from '@/components/ui/AppIcon';

export default function DowntimeCalculator() {
  const [employees, setEmployees] = useState(25);
  const [hourlyWage, setHourlyWage] = useState(45);
  const [revenuePerHour, setRevenuePerHour] = useState(5000);
  const [outageHours, setOutageHours] = useState(4);

  const calculations = useMemo(() => {
    const laborCost = employees * hourlyWage * outageHours;
    const lostRevenue = revenuePerHour * outageHours;
    const totalCost = laborCost + lostRevenue;
    const recoveryOverhead = totalCost * 0.25; // 25% efficiency loss during recovery
    const grandTotal = totalCost + recoveryOverhead;

    return {
      laborCost,
      lostRevenue,
      recoveryOverhead,
      grandTotal,
      perYear: grandTotal * 2, // Assuming 2 major incidents per year
    };
  }, [employees, hourlyWage, revenuePerHour, outageHours]);

  return (
    <section id="downtime" className="py-24 relative overflow-hidden bg-[#0A0B10]">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -mr-64 -mt-64" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-red-500/5 rounded-full blur-[100px] -ml-48 -mb-48" />

      <div className="max-w-[95rem] mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Interactive Controls */}
          <div className="space-y-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-900 uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                Risk Assessment Tool
              </div>
              <h2 className="text-4xl sm:text-6xl font-900 uppercase italic tracking-tighter text-white leading-none">
                The Hidden Cost <br />
                <span className="text-foreground/30">Of Your Downtime.</span>
              </h2>
              <p className="text-lg text-foreground/50 max-w-lg leading-relaxed">
                Most businesses underestimate the financial impact of IT failures. Use our forensic calculator to reveal your true exposure.
              </p>
            </div>

            <div className="space-y-8 bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-8 sm:p-10 backdrop-blur-sm shadow-2xl">
              {/* Employee Slider */}
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <label className="text-xs font-800 text-foreground/40 uppercase tracking-widest">Team Size (Users)</label>
                  <span className="text-2xl font-900 text-primary italic">{employees}</span>
                </div>
                <input 
                  type="range" min="1" max="500" value={employees} 
                  onChange={(e) => setEmployees(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>

              {/* Hourly Wage */}
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <label className="text-xs font-800 text-foreground/40 uppercase tracking-widest">Avg. Hourly Wage ($)</label>
                  <span className="text-2xl font-900 text-primary italic">${hourlyWage}</span>
                </div>
                <input 
                  type="range" min="15" max="250" value={hourlyWage} 
                  onChange={(e) => setHourlyWage(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>

              {/* Revenue per Hour */}
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <label className="text-xs font-800 text-foreground/40 uppercase tracking-widest">Revenue Lost / Hour ($)</label>
                  <span className="text-2xl font-900 text-primary italic">${revenuePerHour.toLocaleString()}</span>
                </div>
                <input 
                  type="range" min="0" max="50000" step="500" value={revenuePerHour} 
                  onChange={(e) => setRevenuePerHour(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>

              {/* Outage Duration */}
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <label className="text-xs font-800 text-foreground/40 uppercase tracking-widest">Hours of Outage</label>
                  <span className="text-2xl font-900 text-red-500 italic">{outageHours}h</span>
                </div>
                <input 
                  type="range" min="1" max="48" value={outageHours} 
                  onChange={(e) => setOutageHours(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-red-500"
                />
              </div>
            </div>
          </div>

          {/* Right: Results Display */}
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/20 rounded-[3rem] blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="relative bg-white text-black rounded-[3rem] p-10 sm:p-16 flex flex-col shadow-2xl overflow-hidden border border-white/10">
              
              {/* Futuristic Background Pattern */}
              <div className="absolute top-0 right-0 p-10 opacity-[0.03] pointer-events-none">
                <Icon name="CurrencyDollarIcon" size={300} />
              </div>

              <div className="space-y-12 relative z-10">
                <div className="space-y-2">
                  <p className="text-[10px] font-900 uppercase tracking-[0.3em] text-black/40">Total Estimated Loss</p>
                  <h3 className="text-6xl sm:text-8xl font-900 italic tracking-tighter text-black tabular-nums leading-none">
                    ${calculations.grandTotal.toLocaleString()}
                  </h3>
                  <p className="text-sm font-800 text-red-600 uppercase tracking-widest">Critical Financial Exposure Identified</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-8 pt-8 border-t border-black/5">
                  <div className="space-y-1">
                    <p className="text-[10px] font-900 uppercase tracking-widest text-black/30">Wasted Labor</p>
                    <p className="text-2xl font-800 italic">${calculations.laborCost.toLocaleString()}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-900 uppercase tracking-widest text-black/30">Lost Revenue</p>
                    <p className="text-2xl font-800 italic">${calculations.lostRevenue.toLocaleString()}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-900 uppercase tracking-widest text-black/30">Recovery Overhead</p>
                    <p className="text-2xl font-800 italic text-red-500">${calculations.recoveryOverhead.toLocaleString()}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-900 uppercase tracking-widest text-black/30">Estimated Annual Risk</p>
                    <p className="text-2xl font-800 italic text-primary">${calculations.perYear.toLocaleString()}</p>
                  </div>
                </div>

                <div className="pt-8 space-y-4">
                  <button 
                    onClick={() => window.dispatchEvent(new CustomEvent('open-assessment', { detail: { startAtBooking: true } }))}
                    className="w-full bg-black text-white py-6 rounded-2xl text-sm font-900 uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl"
                  >
                    Protect Your Profits Now
                  </button>
                  <p className="text-center text-[10px] font-700 text-black/30 uppercase tracking-widest">
                    *Based on industry average efficiency loss metrics.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
