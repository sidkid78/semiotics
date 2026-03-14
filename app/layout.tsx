import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { LayoutDashboard, Brain, Share2, Activity, ShieldAlert } from "lucide-react";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Strategic Synthesis Dashboard",
  description: "Unified Architecture for Autonomous Concept Genesis",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans flex h-screen overflow-hidden`}>
        {/* Sidebar Navigation */}
        <aside className="w-72 glass-nav flex flex-col p-6 z-10">
          <div className="flex items-center gap-3 mb-12 px-2">
            <div className="status-dot bg-amber-500 animate-pulse shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
            <h1 className="text-[10px] font-bold tracking-[0.3em] text-white/40 uppercase">
              Strategic Executive Brief
            </h1>
          </div>

          <nav className="flex-1 space-y-2">
            <NavItem href="/" icon={<LayoutDashboard size={18} />} label="Executive Overview" />
            <div className="h-4" />
            <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.2em] px-4 mb-3">Core Domains</p>
            <NavItem href="/domain-1" icon={<Brain size={18} />} label="Domain I: Genesis" color="text-blue-400" />
            <NavItem href="/domain-2" icon={<Share2 size={18} />} label="Domain II: Semiotics" color="text-purple-400" />
            <NavItem href="/domain-3" icon={<Activity size={18} />} label="Domain III: Interfacing" color="text-emerald-400" />
            <div className="h-4" />
            <NavItem href="/alerts" icon={<ShieldAlert size={18} />} label="Synthesis Risks" color="text-amber-400" />
          </nav>

          <div className="mt-auto border-t border-white/5 pt-6 px-2">
            <div className="flex items-center gap-3 p-2 rounded-xl bg-white/[0.02] border border-white/[0.05]">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-[10px] font-bold border border-white/10">DS</div>
              <div>
                <p className="text-[11px] font-semibold text-white/90">Director Synthesis</p>
                <p className="text-[9px] text-white/30 uppercase tracking-tighter">Secure Terminal L-04</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto relative scroll-smooth bg-[#030303] cyber-grid">
          <div className="relative z-10">
            {children}
          </div>
          
          {/* Background Ambient Glows */}
          <div className="fixed top-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none animate-pulse-slow" />
          <div className="fixed bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none animate-pulse-slow" style={{ animationDelay: '-4s' }} />
        </main>
      </body>
    </html>
  );
}

function NavItem({ href, icon, label, color = "text-white/40" }: { href: string; icon: React.ReactNode; label: string; color?: string }) {
  return (
    <Link 
      href={href} 
      className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-white/[0.04] border border-transparent hover:border-white/[0.05] transition-all group"
    >
      <span className={`${color} group-hover:text-white transition-colors`}>{icon}</span>
      <span className="text-sm font-medium text-white/50 group-hover:text-white transition-colors">{label}</span>
    </Link>
  );
}
