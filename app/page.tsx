import { ArrowRight, ShieldCheck, Zap, Globe, Cpu } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="p-8 lg:p-12 max-w-7xl mx-auto space-y-12">
      {/* Header Section */}
      <header className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-bold uppercase tracking-wider animate-in fade-in slide-in-from-left-4 duration-1000">
          <ShieldCheck size={12} />
          Executive Priority: Deployment Q3
        </div>
        <h1 className="text-4xl lg:text-6xl font-black tracking-tight text-white leading-[1.1] animate-in fade-in slide-in-from-bottom-4 duration-700">
          Unified Architecture for <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 via-purple-400 to-emerald-400 text-glow">
            Autonomous Concept Genesis
          </span>
        </h1>
        <p className="text-lg text-white/50 max-w-2xl leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200">
          A end-to-end operational pipeline capable of autonomously generating radical, non-human concepts and safely assimilating them into the human psyche.
        </p>
      </header>

      {/* High-Impact Insights Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
        <InsightCard 
          title="The Alienation Barrier"
          value="Solved"
          description="Successful decoupling of generation from human semantics while utilizing universal anchors for integration."
          icon={<Globe className="text-blue-400" size={24} />}
        />
        <InsightCard 
          title="Synthesis Integrity"
          value="Objective"
          description="Direct mathematical-to-geometric mapping ensures zero-bias translation through Topological Semiotics."
          icon={<Cpu className="text-purple-400" size={24} />}
        />
        <InsightCard 
          title="Assimilation Stability"
          value="98.4%"
          description="Identification of 65 universal human semantic primes allows for safe implantation of purely alien concepts."
          icon={<Zap className="text-emerald-400" size={24} />}
        />
      </section>

      {/* Unified Pipeline Visualization Snippet */}
      <section className="glass-card p-8 lg:p-12 relative overflow-hidden group">
        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white tracking-tight">The Synthesis Pipeline</h2>
            <div className="space-y-4">
              <PipelineStep number="01" domain="Domain I" title="Genesis Core (AI-to-AI)" description="Recursive Synthesis Engine (RSE) purging human linguistic and cognitive biases." />
              <PipelineStep number="02" domain="Domain II" title="Semiotic Bridge" description="Objective physical manifestation of PRTs through Magneto-Fluidic Transformations." />
              <PipelineStep number="03" domain="Domain III" title="Cognitive Interfacing" description="Safe assimilation through Identity-Safe Framing and Biometric VR Immersion." />
            </div>
            <Link 
              href="/domain-1"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-black font-bold text-sm hover:bg-white/90 transition-all group"
            >
              Enter Simulation Interface
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="relative aspect-square max-w-md mx-auto">
            {/* Visual Placeholder for the Pipeline Diagram */}
            <div className="absolute inset-0 bg-linear-to-tr from-blue-500/20 via-purple-500/20 to-emerald-500/20 rounded-full blur-[60px] animate-pulse" />
            <div className="absolute inset-0 border border-white/10 rounded-full animate-spin-slow" />
            <div className="absolute inset-[10%] border border-white/5 rounded-full animate-reverse-spin-slow" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center space-y-2">
                <div className="text-5xl font-black text-white/10 tracking-tighter">SYNTHESIS</div>
                <div className="text-[10px] font-bold text-white/40 tracking-[0.5em] uppercase">Operational Hub</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Action Grid */}
      <footer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
         <SmallActionCard title="Domain I Report" href="/domain-1" />
         <SmallActionCard title="Domain II Report" href="/domain-2" />
         <SmallActionCard title="Domain III Report" href="/domain-3" />
         <SmallActionCard title="Strategic Tensions" href="/alerts" />
      </footer>
    </div>
  );
}

function InsightCard({ title, value, description, icon }: { title: string; value: string; description: string; icon: React.ReactNode }) {
  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="p-2 rounded-lg bg-white/5 border border-white/10">
          {icon}
        </div>
        <span className="text-2xl font-black text-white tracking-tight">{value}</span>
      </div>
      <div>
        <h3 className="font-bold text-white/90 text-sm mb-1">{title}</h3>
        <p className="text-xs text-white/40 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

function PipelineStep({ number, domain, title, description }: { number: string; domain: string; title: string; description: string }) {
  return (
    <div className="flex gap-6 group cursor-default">
      <div className="flex flex-col items-center">
        <div className="text-[10px] font-black tracking-tighter text-white/20 mb-1">{number}</div>
        <div className="flex-1 w-px bg-white/10 group-last:hidden" />
      </div>
      <div className="pb-8 space-y-1">
        <div className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">{domain}</div>
        <h4 className="text-sm font-bold text-white/90">{title}</h4>
        <p className="text-xs text-white/40 leading-relaxed max-w-sm">{description}</p>
      </div>
    </div>
  );
}

function SmallActionCard({ title, href }: { title: string; href: string }) {
  return (
    <Link href={href} className="p-4 glass-card flex items-center justify-between hover:scale-[1.02]">
      <span className="text-xs font-bold text-white/90">{title}</span>
      <ArrowRight size={14} className="text-white/40" />
    </Link>
  );
}
