"use client";

import { Activity, Beaker, Eye, Heart, BarChart3, ShieldAlert, Brain } from "lucide-react";
import { useState, useEffect } from "react";

export default function Domain3Page() {
  const [cli, setCli] = useState(0.58);
  const [hrv, setHrv] = useState(72);
  const [hrvData, setHrvData] = useState<number[]>(() => [...Array(30)].map(() => 30 + Math.random() * 70));
  const [pupilData, setPupilData] = useState<number[]>(() => [...Array(60)].map(() => 10 + Math.random() * 40));
  const assimilationScore = 78;

  useEffect(() => {
    const interval = setInterval(() => {
      setCli(prev => Math.min(1, Math.max(0.4, prev + (Math.random() - 0.5) * 0.05)));
      setHrv(prev => Math.min(90, Math.max(60, prev + (Math.random() - 0.5) * 2)));
      
      setHrvData(prev => [...prev.slice(1), 30 + Math.random() * 70]);
      setPupilData(prev => [...prev.slice(1), 10 + Math.random() * 40]);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-8 lg:p-12 space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
            <Activity size={12} />
            Domain III: Cognitive Interfacing
          </div>
          <h1 className="text-4xl font-black text-white tracking-tight">
            Human <br />
            <span className="text-emerald-500 text-glow">Assimilation & CRIM</span>
          </h1>
        </div>
        
        <div className="flex gap-4">
          <MetricBox label="Assimilation Score" value={`${assimilationScore}/100`} trend="Target >75" />
          <MetricBox label="Autonomic Stress" value="Low" trend="Nominal" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Biometric Stream */}
        <section className="lg:col-span-2 space-y-8">
          <div className="glass-card p-8 min-h-[400px] flex flex-col space-y-8">
             <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
                  <Activity size={16} className="text-emerald-400" /> Real-time Biometric Stream
                </h3>
                <div className="flex gap-2">
                  <span className="flex items-center gap-1 text-[10px] text-white/40"><div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Live</span>
                </div>
             </div>
             
             <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Simulated Charting Area */}
                <div className="space-y-6">
                   <div className="space-y-2">
                      <div className="flex justify-between text-[10px] font-bold text-white/30 uppercase">
                        <span>Heart Rate Variability (HRV)</span>
                        <span className="text-emerald-400">{hrv.toFixed(0)} ms</span>
                      </div>
                      <div className="h-24 flex items-end gap-[2px]">
                        {hrvData.map((height, i) => (
                          <div 
                            key={i} 
                            className="flex-1 bg-emerald-500/20 rounded-t-sm" 
                            style={{ height: `${height}%` }} 
                          />
                        ))}
                      </div>
                   </div>
                   <div className="space-y-2">
                      <div className="flex justify-between text-[10px] font-bold text-white/30 uppercase">
                        <span>Pupillometry (Mydriasis)</span>
                        <span className="text-blue-400">4.2 mm</span>
                      </div>
                      <div className="h-16 flex items-end gap-px">
                        {pupilData.map((height, i) => (
                          <div 
                            key={i} 
                            className="flex-1 bg-blue-500/20" 
                            style={{ height: `${height}%` }} 
                          />
                        ))}
                      </div>
                   </div>
                </div>

                {/* VR Immersion Status */}
                <div className="glass-card bg-emerald-500/2 p-6 flex flex-col items-center justify-center space-y-4 border-emerald-500/10">
                   <div className="relative">
                      <div className="w-32 h-32 rounded-full border-4 border-emerald-500/20 flex items-center justify-center">
                         <div className="w-24 h-24 rounded-full border-2 border-emerald-500 flex items-center justify-center text-glow text-emerald-500 font-black text-2xl">
                           {cli.toFixed(2)}
                         </div>
                         <svg className="absolute inset-0 w-full h-full -rotate-90">
                            <circle 
                              cx="64" cy="64" r="60" 
                              fill="transparent" 
                              stroke="currentColor" 
                              strokeWidth="4" 
                              strokeDasharray="377" 
                              strokeDashoffset={377 * (1 - cli)}
                              className="text-emerald-500"
                            />
                         </svg>
                      </div>
                   </div>
                   <div className="text-center">
                      <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Cognitive Load Index (CLI)</p>
                      <p className="text-xs text-white/60">Target Buffer: ~0.60</p>
                   </div>
                </div>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6 space-y-4">
              <h3 className="text-xs font-bold text-white/60 uppercase tracking-widest flex items-center gap-2">
                <ShieldAlert size={14} /> Identity-Safe Framing
              </h3>
              <div className="space-y-3">
                <StatusRow label="Self-Affirmation Buffer" value="OPTIMIZED" status="success" />
                <StatusRow label="Continuity Threading" value="ACTIVE" status="success" />
                <StatusRow label="Dissonance Resolution" value="NOMINAL" status="success" />
              </div>
            </div>
            <div className="glass-card p-6 space-y-4">
              <h3 className="text-xs font-bold text-white/60 uppercase tracking-widest flex items-center gap-2">
                <Beaker size={14} /> KPI Checklist
              </h3>
              <div className="space-y-3">
                <ProgressBar label="Semantic Distance (SDR)" progress={82} />
                <ProgressBar label="Homeostasis Index (BHI)" progress={65} />
                <ProgressBar label="Schema Expansion (SEV)" progress={91} />
              </div>
            </div>
          </div>
        </section>

        {/* Integration Dictionary */}
        <aside className="space-y-6">
          <div className="glass-card p-6 space-y-6 border-emerald-500/20">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-white">Universal Mapping Dictionary</h3>
              <p className="text-xs text-white/40">65 Semantic Primes & 6 Vectors</p>
            </div>
            
            <div className="space-y-3">
              <VectorItem label="Temporal/Spatial" icon={<Eye size={14} />} description="[TIME IS A LINEAR PATH]" />
              <VectorItem label="Evaluative/Existential" icon={<BarChart3 size={14} />} description="[UP IS POSITIVE]" />
              <VectorItem label="Causal/Mental" icon={<Brain size={14} />} description="[MIND IS A CONTAINER]" />
              <VectorItem label="Identity Preservation" icon={<Heart size={14} />} description="[SELF IS CORE AXIS]" />
            </div>

            <div className="pt-6 border-t border-white/5">
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <h4 className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-1">Integration Status</h4>
                <p className="text-xs text-white/80 font-medium italic">&quot;The alien has become proxy-familiar. Semantic nullity bypassed.&quot;</p>
              </div>
            </div>
          </div>
        </aside>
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
        <span className="text-[9px] font-bold text-emerald-500 mb-1">{trend}</span>
      </div>
    </div>
  );
}

function StatusRow({ label, value, status }: { label: string; value: string; status: 'success' | 'neutral' | 'danger' }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[11px] text-white/40">{label}</span>
      <span className={`text-[10px] font-bold tracking-wider ${
        status === 'success' ? 'text-emerald-400' : status === 'danger' ? 'text-red-400' : 'text-emerald-400'
      }`}>{value}</span>
    </div>
  );
}

function ProgressBar({ label, progress }: { label: string; progress: number }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-[10px]">
        <span className="text-white/40">{label}</span>
        <span className="text-white/60 font-mono">{progress}%</span>
      </div>
      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
        <div className="h-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}

function VectorItem({ label, icon, description }: { label: string; icon: React.ReactNode; description: string }) {
  return (
    <div className="p-3 rounded-xl bg-white/2 border border-white/5 space-y-1">
      <div className="flex items-center gap-2 text-[11px] font-bold text-white/80">
        <span className="text-emerald-400">{icon}</span>
        {label}
      </div>
      <p className="text-[10px] text-white/40">{description}</p>
    </div>
  );
}
