"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Primitives";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (res.ok) {
        router.push("/dashboard");
      } else {
        const data = await res.json();
        setError(data.error || "Authentication failed");
        setLoading(false);
      }
    } catch (err) {
      setError("An unexpected error occurred.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-md w-full bg-white rounded-3xl p-10 shadow-xl border border-slate-100 z-10 relative">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-md shadow-primary/20">
            <span className="material-symbols-outlined text-3xl font-black">admin_panel_settings</span>
          </div>
          <h1 className="text-3xl font-black text-[#0D1B2A] tracking-tight">AI Co-Pilot</h1>
          <p className="text-sm text-slate-500 font-medium mt-2">Secure Government Authorization</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-error-container/50 border border-error/20 text-on-error-container text-sm font-bold rounded-xl flex items-center space-x-2">
            <span className="material-symbols-outlined text-error text-lg">error</span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Secure Username</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">person</span>
              <input 
                type="text" 
                required
                className="w-full bg-slate-50 border-none rounded-xl pl-12 pr-4 py-4 text-sm focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all font-medium"
                placeholder="Enter authorized ID"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Access Token</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">key</span>
              <input 
                type="password" 
                required
                className="w-full bg-slate-50 border-none rounded-xl pl-12 pr-4 py-4 text-sm focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all font-medium"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <Button variant="primary" className="w-full py-4 mt-8 rounded-xl text-sm uppercase tracking-widest font-black shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all flex items-center justify-center space-x-2" disabled={loading}>
            {loading ? (
              <span className="material-symbols-outlined animate-spin">refresh</span>
            ) : (
              <>
                <span>Authenticate</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </>
            )}
          </Button>
          
          <div className="text-center mt-8">
            <a href="/signup" className="text-xs font-bold text-slate-400 hover:text-primary transition-colors hover:underline">Register New Official Profile</a>
          </div>
        </form>
      </div>
    </div>
  );
}
