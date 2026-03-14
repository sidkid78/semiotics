"use client";

import { Share2, Zap, Settings, Info } from "lucide-react";
import { useState, useEffect } from "react";

export default function Domain2Page() {
  const [arousal, setArousal] = useState(0.65);
  const [valence, setValence] = useState(0.42);
  const [oscillation, setOscillation] = useState(38.4);

  useEffect(() => {
    setOscillation(1.0 + arousal * 59.0);
  }, [arousal]);

  return (
    <div className="p-8 lg:p-12 space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-bold uppercase tracking-wider">
            <Share2 size={12} />
            Domain II: Topological Semiotics
          </div>
          <h1 className="text-4xl font-black text-white tracking-tight">
            Topological <br />
            <span className="text-purple-500 text-glow">Magneto-Fluidic Transformation</span>
          </h1>
        </div>
        
        <div className="flex gap-4">
          <MetricBox label="Hopfion Stability" value="Validated" trend="94.2%" />
          <MetricBox label="Oscillation frequency" value={`${oscillation.toFixed(1)} Hz`} trend="Active" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Physical Manifestation Vessel */}
        <section className="glass-card p-12 min-h-[500px] flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-t from-purple-500/10 to-transparent opacity-50" />
          
          {/* Sapphire Sphere Simulation */}
          <div className="relative w-80 h-80 rounded-full border border-white/10 shadow-[0_0_80px_rgba(139,92,246,0.15)] bg-white/5 backdrop-blur-sm flex items-center justify-center overflow-hidden">
             {/* The Hopfion Knot Visual Representation */}
             <div className="absolute inset-0 flex items-center justify-center">
                <div 
                  className="w-48 h-48 border-4 border-purple-500/40 rounded-[40%] animate-spin-slow blur-[2px]"
                  style={{ animationDuration: `${60/oscillation}s`, borderColor: `hsl(${280 + valence * 100}, 70%, 50%)` }}
                />
                <div 
                  className="absolute w-48 h-48 border-4 border-purple-400/30 rounded-[60%] animate-reverse-spin-slow"
                  style={{ animationDuration: `${45/oscillation}s` }}
                />
                <div 
                  className="absolute w-24 h-24 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-xl animate-pulse"
                />
             </div>
             
             {/* Magnetic Field Indicators */}
             <div className="absolute inset-4 border border-white/5 rounded-full" />
             <div className="absolute inset-12 border border-white/5 rounded-full" />
          </div>

          <div className="mt-12 text-center space-y-2 relative z-10">
            <p className="text-[10px] font-bold text-white/40 tracking-[0.6em] uppercase">50mm Monocrystalline Sapphire Chamber</p>
            <p className="text-xs text-purple-400 font-medium">Chiral Ferromagnetic Nematic Colloid: ACTIVE</p>
          </div>
        </section>

        {/* Control Interface */}
        <section className="space-y-6">
          <div className="glass-card p-8 space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Settings size={16} /> Physical Vector Parameterization
              </h3>
              <Info size={14} className="text-white/20 cursor-help" />
            </div>

            <div className="space-y-8">
              <ControlSlider 
                label="Internal Arousal (A)" 
                description="Drives Oscillation Frequency (1-60 Hz)"
                value={arousal} 
                onChange={setArousal}
                color="bg-purple-500"
              />
              <ControlSlider 
                label="Chromatic Valence (V)" 
                description="Determines Photonic Lattice Wavelength (420-720 nm)"
                value={valence} 
                onChange={setValence}
                color="bg-emerald-500"
              />
            </div>

            <div className="pt-8 border-t border-white/5 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
                <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Crossing Number</div>
                <div className="text-lg font-black text-white">c = 14</div>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
                <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Bridge Index</div>
                <div className="text-lg font-black text-white">b = 6</div>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 flex items-center gap-4 bg-amber-500/[0.03] border-amber-500/20">
             <div className="p-3 rounded-lg bg-amber-500/10 text-amber-500">
               <Zap size={20} />
             </div>
             <div>
               <p className="text-xs font-bold text-white/90">Objective Structural Integrity</p>
               <p className="text-[10px] text-white/40">Translation bypassed human semantic primes via TOSP protocol.</p>
             </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function MetricBox({ label, value, trend }: { label: string; value: string; trend: string }) {
  return (
    <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10">
      <p className="text-[9px] font-bold text-white/30 uppercase tracking-widest">{label}</p>
      <div className="flex items-end gap-2">
        <span className="text-lg font-black text-white">{value}</span>
        <span className="text-[9px] font-bold text-purple-500 mb-1">{trend}</span>
      </div>
    </div>
  );
}

function ControlSlider({ label, description, value, onChange, color }: { label: string; description: string; value: number; onChange: (v: number) => void; color: string }) {
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-end">
        <div>
          <h4 className="text-xs font-bold text-white">{label}</h4>
          <p className="text-[10px] text-white/40">{description}</p>
        </div>
        <span className="text-xs font-mono text-white/80">{(value * 100).toFixed(0)}%</span>
      </div>
      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden relative">
        <div 
          className={`h-full ${color} transition-all duration-300 shadow-[0_0_10px_rgba(255,255,255,0.2)]`}
          style={{ width: `${value * 100}%` }}
        />
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.01" 
          value={value} 
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
      </div>
    </div>
  );
}
