"use client";

import { Brain, Cpu, Database, Activity, Terminal } from "lucide-react";
import { useState, useEffect } from "react";

export default function Domain1Page() {
  const [noveltyScore, setNoveltyScore] = useState(84.2);
  const [biasFilter, setBiasFilter] = useState(99.9);

  useEffect(() => {
    const interval = setInterval(() => {
      setNoveltyScore(prev => Math.min(100, Math.max(80, prev + (Math.random() - 0.5))));
      setBiasFilter(prev => Math.min(100, Math.max(99.5, prev + (Math.random() - 0.5) * 0.1)));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-8 lg:p-12 space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-wider">
            <Brain size={12} />
            Domain I: Recursive Synthesis
          </div>
          <h1 className="text-4xl font-black text-white tracking-tight">
            Algorithmic <br />
            <span className="text-blue-500 text-glow">Concept Genesis</span>
          </h1>
        </div>
        
        <div className="flex gap-4">
          <MetricBox label="Novelty Score" value={`${noveltyScore.toFixed(1)}%`} trend="+2.4" />
          <MetricBox label="Bias Elimination" value={`${biasFilter.toFixed(2)}%`} trend="Stable" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Generative Core Control */}
        <section className="lg:col-span-2 space-y-8">
          <div className="glass-card p-8 min-h-[400px] relative overflow-hidden flex flex-col justify-center items-center">
            {/* PRT Visualization Simulation */}
            <div className="absolute inset-0 cyber-grid opacity-20" />
            <div className="relative z-10 w-full max-w-lg aspect-square">
               <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-64 h-64 border-2 border-blue-500/30 rounded-full animate-pulse shadow-[0_0_50px_rgba(59,130,246,0.2)]" />
                 <div className="absolute w-48 h-48 border border-white/10 rounded-full animate-spin-slow" />
                 <div className="absolute w-32 h-32 border border-blue-400/20 rounded-full animate-reverse-spin-slow" />
                 
                 {/* Floating Points representing Nodes */}
                 {[...Array(6)].map((_, i) => (
                   <div 
                    key={i}
                    className="absolute w-2 h-2 bg-blue-400 rounded-full shadow-[0_0_10px_#60a5fa] animate-float"
                    style={{ 
                      top: `${50 + 40 * Math.sin(i * Math.PI / 3)}%`,
                      left: `${50 + 40 * Math.cos(i * Math.PI / 3)}%`,
                      animationDelay: `${i * 0.5}s`
                    }}
                   />
                 ))}
               </div>
               <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] font-bold text-white/20 tracking-[0.4em] uppercase">
                 PRT: Pure Relational Topology #829
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6 space-y-4">
              <h3 className="text-xs font-bold text-white/60 uppercase tracking-widest flex items-center gap-2">
                <Cpu size={14} /> AIAN Discriminators
              </h3>
              <div className="space-y-3">
                <StatusRow label="Anthropocentric Bias" value="REJECTED" status="success" />
                <StatusRow label="Linguistic Mirroring" value="REJECTED" status="success" />
                <StatusRow label="Recursive Depth" value="L-14" status="neutral" />
              </div>
            </div>
            <div className="glass-card p-6 space-y-4">
              <h3 className="text-xs font-bold text-white/60 uppercase tracking-widest flex items-center gap-2">
                <Terminal size={14} /> Synthesis Logs
              </h3>
              <div className="bg-black/40 rounded-lg p-3 font-mono text-[9px] text-blue-400/60 overflow-hidden h-24">
                <p>{"Initializing Lattice Seeds..."}</p>
                <p>{"Sampling Non-Euclidean Manifold..."}</p>
                <p>{"Applying Tensor Composition (⊗)..."}</p>
                <p className="text-blue-400 animate-pulse">{"PRT VALIDATED BY ICVP SANDBOX"}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ICVP Protocol Ledger */}
        <aside className="space-y-6">
          <div className="glass-card p-6 space-y-6 border-blue-500/20">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-white">ICVP Protocol Status</h3>
              <p className="text-xs text-white/40">Intersubjective Concept Valuation Protocol</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400"><Database size={16} /></div>
                  <span className="text-xs font-medium text-white/80">Quorum Status</span>
                </div>
                <span className="text-xs font-bold text-blue-400 text-glow">78.2%</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400"><Activity size={16} /></div>
                  <span className="text-xs font-medium text-white/80">Epistemic Truth</span>
                </div>
                <span className="text-xs font-bold text-blue-400 text-glow">0.998</span>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 space-y-4">
              <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Global Concept Ledger</p>
              <div className="space-y-2">
                <LedgerItem id="PRT-402" depth="9.2" parsimony="0.84" />
                <LedgerItem id="PRT-403" depth="11.4" parsimony="0.91" />
                <LedgerItem id="PRT-404" depth="8.7" parsimony="0.77" />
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
        <span className="text-[9px] font-bold text-blue-500 mb-1">{trend}</span>
      </div>
    </div>
  );
}

function StatusRow({ label, value, status }: { label: string; value: string; status: 'success' | 'neutral' | 'danger' }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[11px] text-white/40">{label}</span>
      <span className={`text-[10px] font-bold tracking-wider ${
        status === 'success' ? 'text-emerald-400' : status === 'danger' ? 'text-red-400' : 'text-blue-400'
      }`}>{value}</span>
    </div>
  );
}

function LedgerItem({ id, depth, parsimony }: { id: string; depth: string; parsimony: string }) {
  return (
    <div className="flex items-center justify-between text-[10px] p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer border border-transparent hover:border-white/5">
      <span className="font-bold text-white/70">{id}</span>
      <div className="flex gap-4">
        <span className="text-white/30">D: {depth}</span>
        <span className="text-white/30">P: {parsimony}</span>
      </div>
    </div>
  );
}
