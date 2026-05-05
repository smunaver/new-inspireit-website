'use client';

import React, { useState, useEffect } from 'react';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const initialAttacks = [
  { id: 1, name: "Stockholm", coordinates: [18.0686, 59.3293], color: "#E8FF47" },
  { id: 2, name: "New York", coordinates: [-74.006, 40.7128], color: "#E8FF47" },
  { id: 3, name: "Singapore", coordinates: [103.8198, 1.3521], color: "#E8FF47" },
  { id: 4, name: "London", coordinates: [-0.1278, 51.5074], color: "#E8FF47" },
  { id: 5, name: "Tokyo", coordinates: [139.6917, 35.6895], color: "#E8FF47" },
  { id: 6, name: "Sydney", coordinates: [151.2093, -33.8688], color: "#E8FF47" },
];

export default function CyberThreatMapSection() {
  const [attacks, setAttacks] = useState(initialAttacks);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setAttacks(prev => prev.map(attack => ({
        ...attack,
        id: Math.random()
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full py-12 overflow-hidden bg-transparent">
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes neon-pulse-yellow {
          0%, 100% { filter: drop-shadow(0 0 5px rgba(232, 255, 71, 0.4)) drop-shadow(0 0 10px rgba(232, 255, 71, 0.2)); }
          50% { filter: drop-shadow(0 0 15px rgba(232, 255, 71, 0.8)) drop-shadow(0 0 30px rgba(232, 255, 71, 0.4)); }
        }
        .yellow-neon-map {
          filter: drop-shadow(0 0 10px rgba(232, 255, 71, 0.1));
        }
        .marker-pulse-yellow {
          animation: neon-pulse-yellow 2s ease-in-out infinite;
        }
      `}} />

      <div className="w-full flex flex-col items-center">
        {/* Map Container */}
        <div className="w-full relative aspect-[2/1] scale-105 sm:scale-120">
          
          {/* Cyber Grid Overlay */}
          <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{
            backgroundImage: `radial-gradient(#E8FF47 0.5px, transparent 0.5px)`,
            backgroundSize: '20px 20px'
          }} />

          {/* Yellow Glow Aura */}
          <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
            <div className="w-[80%] h-[80%] rounded-full bg-primary/10 blur-[60px]" />
          </div>

          <ComposableMap
            projectionConfig={{ scale: 145, center: [0, 20] }}
            width={800}
            height={400}
            className="w-full h-full yellow-neon-map relative z-10"
          >
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onMouseEnter={() => setHoveredCountry(geo.properties.name)}
                    onMouseLeave={() => setHoveredCountry(null)}
                    style={{
                      default: {
                        fill: "#050505",
                        stroke: hoveredCountry === geo.properties.name ? "#E8FF47" : "rgba(232, 255, 71, 0.25)",
                        strokeWidth: hoveredCountry === geo.properties.name ? 1.5 : 0.8,
                        outline: "none",
                        transition: "all 0.3s ease",
                      },
                      hover: {
                        fill: "rgba(232, 255, 71, 0.15)",
                        stroke: "#E8FF47",
                        strokeWidth: 2,
                        outline: "none",
                        filter: "drop-shadow(0 0 15px rgba(232, 255, 71, 0.8))",
                      },
                      pressed: {
                        fill: "#E8FF47",
                        outline: "none",
                      },
                    }}
                  />
                ))
              }
            </Geographies>

            {attacks.map(({ id, coordinates, color }) => (
              <Marker key={id} coordinates={coordinates as [number, number]}>
                <g className="marker-pulse-yellow">
                  {/* High Visibility Yellow Pulse */}
                  <circle r={8} fill="transparent" stroke={color} strokeWidth={1} opacity={0.6}>
                    <animate attributeName="r" from="2" to="16" dur="1.5s" repeatCount="indefinite" />
                    <animate attributeName="opacity" from="1" to="0" dur="1.5s" repeatCount="indefinite" />
                  </circle>
                  
                  {/* Core Neon Yellow Point */}
                  <circle r={3} fill={color} className="filter drop-shadow-[0_0_8px_rgba(232,255,71,1)]" />
                  <circle r={5} fill={color} opacity={0.3} className="blur-[2px]" />
                </g>
              </Marker>
            ))}
          </ComposableMap>

          {/* High Contrast Tooltip */}
          {hoveredCountry && (
            <div className="absolute top-4 right-4 z-20">
              <div className="bg-black/90 border-2 border-primary/50 p-4 rounded-xl shadow-[0_0_30px_rgba(232,255,71,0.2)] backdrop-blur-xl">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
                  <span className="text-[10px] font-900 text-primary uppercase tracking-[0.3em]">Threat Scan</span>
                </div>
                <div className="text-lg font-900 text-white uppercase tracking-tighter mb-1 italic">{hoveredCountry}</div>
                <div className="text-[9px] text-white/40 uppercase tracking-widest font-mono">Status: Secure</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
