"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Primitives";

export interface SpeechParams { event: string; topic: string; points: string[]; tone: string; duration: string; language: string; }

export function SpeechParamsPanel({ onGenerate }: { onGenerate: (params: SpeechParams) => void }) {
  const [params, setParams] = useState({
    event: "Ward 12 Road Inauguration",
    topic: "PM Awas Yojana launch",
    points: ["Empowering the marginalized", "Direct Benefit Transfer efficiency", "Infrastructure for the future"],
    tone: "Formal",
    duration: "10 min",
    language: "Hindi"
  });

  const tones = [
    { name: "Formal", icon: "account_balance" },
    { name: "Inspirational", icon: "auto_awesome" },
    { name: "Empathetic", icon: "favorite" },
    { name: "Assertive", icon: "campaign" }
  ];

  return (
    <section className="w-[35%] bg-surface-container border-r border-outline-variant/10 overflow-y-auto no-scrollbar p-10">
      <div className="max-w-md mx-auto space-y-8">
        <div>
          <span className="text-[10px] font-bold tracking-widest text-secondary uppercase block mb-2">SPEECH CONTEXT</span>
          <h1 className="text-2xl font-black text-on-surface mb-6">Drafting Parameters</h1>
        </div>
        
        <div className="space-y-6">
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-tertiary uppercase tracking-wider ml-1">Event or Location</label>
            <input 
              className="w-full bg-surface-container-lowest border-none rounded-md px-4 py-3 text-on-surface shadow-sm focus:ring-2 focus:ring-primary-container/30 transition-all outline-none" 
              type="text" 
              value={params.event}
              onChange={(e) => setParams({...params, event: e.target.value})}
            />
          </div>
          
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-tertiary uppercase tracking-wider ml-1">Topic / Scheme</label>
            <input 
              className="w-full bg-surface-container-lowest border-none rounded-md px-4 py-3 text-on-surface shadow-sm focus:ring-2 focus:ring-primary-container/30 transition-all outline-none" 
              type="text" 
              value={params.topic}
              onChange={(e) => setParams({...params, topic: e.target.value})}
            />
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-semibold text-tertiary uppercase tracking-wider ml-1">Key Points</label>
            <div className="space-y-2">
              {params.points.map((point, i) => (
                <div key={i} className="flex items-center gap-2 bg-surface-container-lowest p-1 rounded-md shadow-sm">
                  <input 
                    className="flex-1 bg-transparent border-none text-sm px-3 focus:ring-0 outline-none" 
                    type="text" 
                    value={point}
                    onChange={(e) => {
                      const newPoints = [...params.points];
                      newPoints[i] = e.target.value;
                      setParams({...params, points: newPoints});
                    }}
                  />
                  <button 
                    onClick={() => {
                      const newPoints = params.points.filter((_, idx) => idx !== i);
                      setParams({...params, points: newPoints});
                    }}
                    className="p-1.5 hover:bg-surface-container rounded text-slate-400"
                  >
                    <span className="material-symbols-outlined text-sm font-bold" data-icon="close">close</span>
                  </button>
                </div>
              ))}
              <div className="flex items-center gap-2 mt-2">
                <input 
                  type="text" 
                  id="new-point-input"
                  placeholder="Add a new keypoint..." 
                  className="flex-1 bg-surface-container-lowest border border-dashed border-outline-variant/50 rounded-md text-sm px-3 py-2.5 focus:ring-1 focus:ring-primary-container/30 transition-all outline-none" 
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                      setParams({...params, points: [...params.points, e.currentTarget.value.trim()]});
                      e.currentTarget.value = '';
                    }
                  }}
                />
                <button 
                  onClick={() => {
                    const input = document.getElementById('new-point-input') as HTMLInputElement;
                    if (input && input.value.trim()) {
                      setParams({...params, points: [...params.points, input.value.trim()]});
                      input.value = '';
                    }
                  }}
                  className="bg-primary-container/10 text-primary px-3 py-2 rounded-md hover:bg-primary-container/20 transition-colors flex items-center justify-center shadow-sm"
                >
                  <span className="material-symbols-outlined text-sm font-bold" data-icon="add">add</span>
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-semibold text-tertiary uppercase tracking-wider ml-1">Tone Selection</label>
            <div className="grid grid-cols-2 gap-3">
              {tones.map((tone) => (
                <button 
                  key={tone.name}
                  onClick={() => setParams({...params, tone: tone.name})}
                  className={`p-4 rounded-md border-2 text-left transition-all ${params.tone === tone.name ? 'border-primary-container bg-primary-container/5' : 'border-transparent bg-surface-container-lowest hover:border-outline-variant'}`}
                >
                  <span className={`material-symbols-outlined mb-1 ${params.tone === tone.name ? 'text-primary' : 'text-slate-400'}`} data-icon={tone.icon} data-weight={params.tone === tone.name ? 'fill' : 'normal'}>{tone.icon}</span>
                  <p className={`text-xs font-bold ${params.tone === tone.name ? 'text-on-surface' : 'text-slate-500'}`}>{tone.name}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-semibold text-tertiary uppercase tracking-wider ml-1">Duration</label>
            <div className="flex bg-surface-container-lowest rounded-md p-1 shadow-sm">
              {["5 min", "10 min", "15 min", "20 min"].map((d) => (
                <button 
                  key={d}
                  onClick={() => setParams({...params, duration: d})}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all ${params.duration === d ? 'bg-secondary text-white shadow-md' : 'text-slate-400 hover:text-on-surface'}`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-semibold text-tertiary uppercase tracking-wider ml-1">Language</label>
            <div className="relative">
              <select 
                className="w-full bg-surface-container-lowest border-none rounded-md px-4 py-3 text-on-surface shadow-sm focus:ring-2 focus:ring-primary-container/30 transition-all outline-none appearance-none"
                value={params.language}
                onChange={(e) => setParams({...params, language: e.target.value})}
              >
                <option>English</option>
                <option>Hindi</option>
                <option>Marathi</option>
                <option>Bengali</option>
              </select>
              <span className="material-symbols-outlined absolute right-3 top-3 text-slate-400 pointer-events-none" data-icon="expand_more">expand_more</span>
            </div>
          </div>

          <button 
            onClick={() => onGenerate(params)}
            className="w-full bg-primary-container text-white py-4 rounded-md font-black text-lg shadow-xl shadow-primary-container/30 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined" data-icon="bolt">bolt</span>
            Generate Speech
          </button>
        </div>
      </div>
    </section>
  );
}
