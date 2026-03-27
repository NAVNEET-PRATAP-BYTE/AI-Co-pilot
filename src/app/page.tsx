import { Button } from "@/components/ui/Primitives";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-surface selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined font-black">admin_panel_settings</span>
            </div>
            <span className="text-xl font-black text-on-surface tracking-tight">AI Co-Pilot</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/login">
              <span className="text-sm font-bold text-slate-500 hover:text-primary transition-colors cursor-pointer">Official Login</span>
            </Link>
            <Link href="/signup">
              <Button variant="primary" className="py-2.5 px-6 rounded-xl shadow-lg shadow-primary/20">
                Register Profile
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 right-[-10%] w-[50%] h-[70%] bg-primary/5 rounded-full blur-[100px]"></div>
          <div className="absolute top-[20%] left-[-10%] w-[40%] h-[60%] bg-secondary/5 rounded-full blur-[100px]"></div>
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex flex-col items-center justify-center space-x-2 bg-white border border-slate-100 px-4 py-2 rounded-full mb-8 shadow-sm">
            <span className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center space-x-2">
              <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
              <span>Next-Gen Governance</span>
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-[#0D1B2A] tracking-tighter leading-[1.1] mb-8">
            The intelligent command center for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Public Leaders.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-500 font-medium max-w-3xl mx-auto mb-12 leading-relaxed">
            Empower your administration with real-time constituency analytics, AI-driven speech drafting, grievance tracking, and automated meeting insights all in one secure platform.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup">
              <Button variant="primary" className="py-4 px-8 text-base rounded-2xl shadow-xl shadow-primary/20 w-full sm:w-auto flex items-center justify-center space-x-2">
                <span>Deploy System</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </Button>
            </Link>
            <Button variant="secondary" className="py-4 px-8 text-base rounded-2xl w-full sm:w-auto flex items-center justify-center space-x-2 bg-white">
              <span className="material-symbols-outlined font-light">play_circle</span>
              <span>Watch Demo</span>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-[#0D1B2A] tracking-tight mb-4">Unmatched Administrative Power</h2>
            <p className="text-slate-500 font-medium max-w-2xl mx-auto">Seamlessly integrated modules designed specifically for mayors, senators, and public administrators.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "monitoring",
                title: "Constituency Analytics",
                desc: "Real-time tracking of scheme progress, grievance resolutions, and ward-level budget utilization."
              },
              {
                icon: "mic",
                title: "AI Speech Studio",
                desc: "Draft context-aware, highly personalized speeches using Google's advanced Gemini intelligence."
              },
              {
                icon: "newspaper",
                title: "News Intelligence",
                desc: "Instant aggregated briefings on local and global events matching your administrative priorities."
              }
            ].map((feat, i) => (
              <div key={i} className="bg-surface-container-low p-8 rounded-3xl border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm text-primary mb-6">
                  <span className="material-symbols-outlined text-2xl">{feat.icon}</span>
                </div>
                <h3 className="text-xl font-black text-[#0D1B2A] mb-3">{feat.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-100 bg-surface-container-low text-center">
        <div className="flex items-center justify-center space-x-2 mb-4 opacity-50">
          <span className="material-symbols-outlined">shield</span>
          <span className="text-sm font-bold uppercase tracking-widest">Government Grade Software</span>
        </div>
        <p className="text-sm font-medium text-slate-500">© 2026 AI Co-Pilot for Public Leaders. Secure Local Edition.</p>
      </footer>
    </div>
  );
}
