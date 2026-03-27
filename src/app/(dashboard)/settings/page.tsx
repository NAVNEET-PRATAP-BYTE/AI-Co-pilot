"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Primitives";

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    name: "Navneet Pratap",
    designation: "DM",
    constituency: "Varanasi North",
    language: "English",
    notifications: true,
    darkMode: false,
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-2xl font-black text-on-surface">Settings</h1>
        <p className="text-slate-500 font-medium text-sm mt-1">Manage your profile, system preferences, and AI configurations.</p>
      </div>

      {saved && (
        <div className="p-4 bg-green-50 border border-green-200 text-green-700 text-sm font-bold rounded-xl flex items-center space-x-2">
          <span className="material-symbols-outlined text-green-600">check_circle</span>
          <span>Settings saved successfully.</span>
        </div>
      )}

      {/* Profile Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-5">
        <h2 className="text-base font-black text-on-surface flex items-center space-x-2">
          <span className="material-symbols-outlined text-primary">manage_accounts</span>
          <span>Official Profile</span>
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "Full Name", key: "name" as const, icon: "person" },
            { label: "Administration Post / Designation", key: "designation" as const, icon: "badge" },
            { label: "Constituency / District", key: "constituency" as const, icon: "location_on" },
          ].map(field => (
            <div key={field.key} className={field.key === "constituency" ? "col-span-2" : ""}>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[14px]">{field.icon}</span>
                {field.label}
              </label>
              <input
                type="text"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-[900] text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all outline-none"
                value={form[field.key] as string}
                onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
              />
            </div>
          ))}
        </div>
      </div>

      {/* AI Language Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-5">
        <h2 className="text-base font-black text-on-surface flex items-center space-x-2">
          <span className="material-symbols-outlined text-primary">robot_2</span>
          <span>AI Configuration</span>
        </h2>
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[14px]">language</span>
            Default AI Response Language
          </label>
          <select
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-[900] text-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all outline-none appearance-none"
            value={form.language}
            onChange={(e) => setForm({ ...form, language: e.target.value })}
          >
            {["English", "Hindi", "Bengali", "Tamil", "Telugu", "Marathi", "Gujarati"].map(lang => (
              <option key={lang} value={lang}>{lang}</option>
            ))}
          </select>
        </div>
        <div className="flex items-center justify-between py-2">
          <div>
            <p className="text-sm font-bold text-on-surface">AI Alert Notifications</p>
            <p className="text-xs text-slate-400 font-medium">Get notified when Gemini detects critical news or risks.</p>
          </div>
          <button
            onClick={() => setForm({ ...form, notifications: !form.notifications })}
            className={`relative w-12 h-6 rounded-full transition-colors ${form.notifications ? "bg-primary" : "bg-slate-200"}`}
          >
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${form.notifications ? "left-7" : "left-1"}`}></div>
          </button>
        </div>
      </div>

      {/* Security */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-5">
        <h2 className="text-base font-black text-on-surface flex items-center space-x-2">
          <span className="material-symbols-outlined text-primary">shield_lock</span>
          <span>Security</span>
        </h2>
        <div className="flex items-center justify-between bg-surface-container-low p-4 rounded-xl">
          <div>
            <p className="text-sm font-bold text-on-surface">Authentication Method</p>
            <p className="text-xs text-slate-400 font-medium">Local JSON-based (Development Mode)</p>
          </div>
          <span className="text-[10px] font-black text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">LOCAL</span>
        </div>
        <button
          onClick={() => { document.cookie = "auth-token=; Max-Age=0; path=/"; window.location.href = "/login"; }}
          className="text-sm font-bold text-error hover:underline flex items-center space-x-1"
        >
          <span className="material-symbols-outlined text-[16px]">logout</span>
          <span>Sign out of this session</span>
        </button>
      </div>

      <Button variant="primary" className="py-3 px-8 rounded-xl shadow-lg shadow-primary/20" onClick={handleSave}>
        Save All Changes
      </Button>
    </div>
  );
}
