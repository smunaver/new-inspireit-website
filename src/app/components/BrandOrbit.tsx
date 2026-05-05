'use client';

import React from 'react';

const row1 = [
  { name: 'CISCO' },
  { name: 'ZOHO' },
  { name: 'ARUBA' },
  { name: '42 GEARS' },
];

const row2 = [
  { name: 'SOPHOS' },
  { name: 'CROWDSTRIKE' },
  { name: 'FORTINET' },
  { name: 'SEQRITE' },
];

export default function BrandOrbit() {
  return (
    <div className="w-full py-4 flex flex-col items-center gap-4 overflow-hidden rounded-2xl border border-white/5 bg-white/5 backdrop-blur-md shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] relative">
      <style dangerouslySetInnerHTML={{ __html: `
        .marquee-container {
          display: flex;
          gap: 2rem;
          white-space: nowrap;
          width: 100%;
        }
        
        .marquee-track-1 {
          display: flex;
          gap: 2rem;
          animation: scroll-left 70s linear infinite;
        }
        
        .marquee-track-2 {
          display: flex;
          gap: 2rem;
          animation: scroll-right 70s linear infinite;
        }
        
        .brand-text {
          color: rgba(255, 176, 0, 0.4);
          font-family: var(--font-orbitron);
          font-weight: 700;
          letter-spacing: 0.15em;
          font-size: 0.6rem;
          transition: all 0.3s ease;
        }
        
        .brand-text:hover {
          color: #fff;
          text-shadow: 0 0 15px rgba(255, 176, 0, 0.6);
          cursor: default;
        }

        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        
        @keyframes scroll-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }

        .fade-mask {
          mask-image: linear-gradient(to right, transparent, black 20%, black 80%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 20%, black 80%, transparent);
        }
      `}} />

      {/* Ticker Header */}
      <div className="flex items-center gap-3 mb-0 z-10">
        <div className="h-[1px] w-6 bg-orange-500/20" />
        <span className="text-[10px] font-900 uppercase tracking-[0.3em] text-white/50" style={{ fontFamily: 'var(--font-orbitron)' }}>
          Tech Partners
        </span>
        <div className="h-[1px] w-6 bg-orange-500/20" />
      </div>

      <div className="relative w-full fade-mask z-10">
        {/* Row 1 */}
        <div className="marquee-container mb-4">
          <div className="marquee-track-1">
            {[...row1, ...row1, ...row1, ...row1, ...row1].map((brand, i) => (
              <div key={`${brand.name}-${i}`} className="brand-text">
                {brand.name}
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 */}
        <div className="marquee-container">
          <div className="marquee-track-2">
            {[...row2, ...row2, ...row2, ...row2, ...row2].map((brand, i) => (
              <div key={`${brand.name}-${i}`} className="brand-text">
                {brand.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
