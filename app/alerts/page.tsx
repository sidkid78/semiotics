"use client";

import { ShieldAlert, AlertTriangle, Zap, Info, ArrowUpRight } from "lucide-react";

export default function AlertsPage() {
  return (
    <div className="p-8 lg:p-12 space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-bold uppercase tracking-wider">
          <ShieldAlert size={12} />
          High-Level Strategic Tensions
        </div>
        <h1 className="text-4xl font-black text-white tracking-tight">
          Synthesis Risk <br />
          <span className="text-amber-500 text-glow">Critical Analysis</span>
        </h1>
        <p className="text-lg text-white/50 max-w-2xl">
          Identifying fundamental contradictions between autonomous generation integrity and human biological constraints.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Risk 1 */}
        <div className="glass-card p-8 space-y-6 border-amber-500/10">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Novelty vs. Familiarity</h2>
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500"><AlertTriangle size={20} /></div>
          </div>
          
          <div className="space-y-4">
              <p className="text-sm text-white/70 leading-relaxed italic">
                Domain 1 explicitly penalizes human cognitive templates to achieve radical novelty, yet Domain 3 relies on 65 universal human semantic primes for integration.
              </p>
            
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-red-500/50 uppercase tracking-widest">Strategic Risk</p>
              <p className="text-sm text-white/80 border-l-2 border-red-500/20 pl-4 py-1">
                Aggressive scaffolding into familiar linguistic primes risks neutralizing the radical mathematical novelty. We risk making the "alien" so familiar it ceases to be transformative.
              </p>
            </div>
          </div>

          <button className="w-full py-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-bold uppercase tracking-widest hover:bg-amber-500/20 transition-all flex items-center justify-center gap-2">
            View Deployment Parameters <ArrowUpRight size={14} />
          </button>
        </div>

        {/* Risk 2 */}
        <div className="glass-card p-8 space-y-6 border-amber-500/10">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Integrity vs. Dilution</h2>
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500"><Zap size={20} /></div>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">The Contradiction</p>
              <p className="text-sm text-white/70 leading-relaxed italic">
                Domain 2 maintains absolute objective geometric integrity. Domain 3 scales down delivery density if the user's Biometric Cognitive Load Index (CLI) exceeds ~0.6.
              </p>
            </div>
            
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-red-500/50 uppercase tracking-widest">Strategic Risk</p>
              <p className="text-sm text-white/80 border-l-2 border-red-500/20 pl-4 py-1">
                Throttling delivery to appease the human autonomic nervous system compromises the objective structural totality. We are sacrificing epistemic completeness for biological comfort.
              </p>
            </div>
          </div>

          <button className="w-full py-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-bold uppercase tracking-widest hover:bg-amber-500/20 transition-all flex items-center justify-center gap-2">
             Review Homeostasis Index <ArrowUpRight size={14} />
          </button>
        </div>

        {/* Next Steps / Executive Action */}
        <section className="md:col-span-2 glass-card p-8 flex flex-col md:flex-row gap-12 items-center bg-blue-500/2 border-blue-500/10">
           <div className="space-y-4 flex-1">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-400">
                <Info size={16} /> Prioritized Executive Action
              </div>
              <h3 className="text-2xl font-bold text-white">Develop &quot;Abstraction Calibration&quot; Airlock</h3>
              <p className="text-sm text-white/50 leading-relaxed">
                Engineer a dynamic middleware protocol between TMFT (D2) and CRIM (D3) that calculates the exact required ratio of PRT structural purity to semantic scaffolding.
              </p>
           </div>
           
           <div className="flex flex-col gap-3 w-full md:w-auto min-w-[200px]">
              <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-center">
                <p className="text-[10px] font-bold text-white/30 uppercase underline underline-offset-4 mb-2">30 Day Milestone</p>
                <p className="text-xs font-bold text-white">Map Physical to Primes</p>
              </div>
              <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20 text-center">
                <p className="text-[10px] font-bold text-blue-400 uppercase underline underline-offset-4 mb-2">60 Day Milestone</p>
                <p className="text-xs font-bold text-white">Proof-of-Utility Sandbox</p>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
}
