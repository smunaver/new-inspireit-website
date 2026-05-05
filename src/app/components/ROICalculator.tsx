'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

export default function ROICalculator() {
  const [employees, setEmployees] = useState(25);
  const [currentCost, setCurrentCost] = useState(5000);

  const calculateSavings = () => {
    // Basic logic: Inspireit typically reduces costs by 40%
    const annualLegacy = currentCost * 12;
    const annualInspireit = (currentCost * 0.6) * 12;
    return annualLegacy - annualInspireit;
  };

  return (
    <section className="py-24 sm:py-32 bg-foreground/[0.02] border-y border-foreground/5 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="section-label text-primary">Financial Optimization</span>
              <h2 className="text-4xl sm:text-6xl font-800 tracking-tight leading-[0.9] text-foreground uppercase italic">
                Predictable<br />
                <span className="text-foreground/40">Growth Scaling.</span>
              </h2>
            </div>
            
            <p className="text-lg text-foreground/50 leading-relaxed font-light max-w-xl">
              Stop guessing your IT budget. Our flat-rate model eliminates surprise invoices and reduces overall operational overhead by up to 40%.
            </p>

            <div className="grid sm:grid-cols-2 gap-8 pt-8">
              <div className="space-y-3">
                <div className="text-3xl font-900 text-foreground italic">40%</div>
                <div className="text-[10px] font-800 uppercase tracking-widest text-foreground/40">Avg Cost Reduction</div>
              </div>
              <div className="space-y-3">
                <div className="text-3xl font-900 text-foreground italic">Zero</div>
                <div className="text-[10px] font-800 uppercase tracking-widest text-foreground/40">Hidden Service Fees</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="p-8 sm:p-12 rounded-[3rem] bg-card border border-foreground/10 shadow-2xl backdrop-blur-xl">
              <h3 className="text-2xl font-800 text-foreground mb-10 uppercase tracking-tight">Savings Calculator</h3>
              
              <div className="space-y-10">
                {/* Employee Slider */}
                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <label className="text-xs font-900 uppercase tracking-widest text-foreground/50">Team Size</label>
                    <span className="text-2xl font-900 text-primary">{employees} Employees</span>
                  </div>
                  <input 
                    type="range" 
                    min="5" 
                    max="200" 
                    step="5"
                    value={employees}
                    onChange={(e) => setEmployees(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-foreground/10 rounded-full appearance-none cursor-pointer accent-primary"
                  />
                </div>

                {/* Monthly Cost Slider */}
                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <label className="text-xs font-900 uppercase tracking-widest text-foreground/50">Current Monthly IT Spend</label>
                    <span className="text-2xl font-900 text-primary">₹{currentCost.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="1000" 
                    max="50000" 
                    step="1000"
                    value={currentCost}
                    onChange={(e) => setCurrentCost(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-foreground/10 rounded-full appearance-none cursor-pointer accent-primary"
                  />
                </div>

                {/* Results Card */}
                <div className="mt-12 p-8 rounded-[2rem] bg-primary text-primary-foreground space-y-2 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-20">
                    <Icon name="CurrencyDollarIcon" size={80} />
                  </div>
                  <p className="text-[10px] font-900 uppercase tracking-[0.2em] opacity-70">Projected Annual Savings</p>
                  <div className="text-5xl font-900 tracking-tighter italic">
                    ₹{calculateSavings().toLocaleString()}
                  </div>
                  <p className="text-xs font-600 opacity-80 pt-4">
                    Redirect these funds toward innovation and core business growth.
                  </p>
                </div>

                <button className="w-full bg-foreground text-background py-5 rounded-2xl text-sm font-900 uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-xl">
                  Get Detailed Financial Audit
                </button>
              </div>
            </div>
            
            {/* Decorative Floating Element */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/20 rounded-[2rem] -z-10 blur-xl animate-pulse" />
          </div>

        </div>
      </div>
    </section>
  );
}
