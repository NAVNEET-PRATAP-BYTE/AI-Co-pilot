"use client";

import { useState, useEffect } from "react";
import { Button, Card } from "@/components/ui/Primitives";

export function MeetingRecorder({ onStop }: { onStop: (transcript: string) => void }) {
  const [isRecording, setIsRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout | undefined = undefined;
    if (isRecording) {
      interval = setInterval(() => {
        setSeconds(s => s + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleToggle = () => {
    if (isRecording) {
      setIsRecording(false);
      onStop("Mocked transcript: The meeting discussed the new road project in Ward 12. Public concerns about drainage were noted. The Councilor promised a site visit on Tuesday. Immediate allocation of ₹15 Lakhs for preliminary work was approved.");
    } else {
      setSeconds(0);
      setIsRecording(true);
    }
  };

  return (
    <Card className="p-10 flex flex-col items-center justify-center gap-8 relative overflow-hidden group border-2 border-surface-container hover:border-primary-container transition-colors">
      <div className="flex flex-col items-center gap-4">
        <div className="text-[10px] font-black tracking-widest text-slate-400 uppercase">Live Session Recorder</div>
        <div className="text-6xl font-black font-mono text-on-surface tabular-nums">{formatTime(seconds)}</div>
      </div>

      <div className="relative">
        <div className={`absolute inset-0 bg-error rounded-full animate-ping opacity-20 ${!isRecording && 'hidden'}`}></div>
        <button 
          onClick={handleToggle}
          className={`w-24 h-24 rounded-full flex items-center justify-center shadow-2xl transition-all active:scale-90 ${isRecording ? 'bg-error text-white scale-110' : 'bg-primary-container text-white'}`}
        >
          <span className="material-symbols-outlined text-4xl" data-icon={isRecording ? "stop" : "mic"} data-weight="fill">{isRecording ? "stop" : "mic"}</span>
        </button>
      </div>

      <div className="flex items-center gap-2">
        {Array.from({ length: 24 }).map((_, i) => (
          <div 
            key={i} 
            className={`w-1 rounded-full transition-all duration-300 ${isRecording ? 'bg-primary-container animate-pulse' : 'bg-slate-200'}`}
            style={{ height: isRecording ? `${(i % 5) * 8 + 10}px` : '4px' }}
          ></div>
        ))}
      </div>

      <div className="text-center space-y-2">
        <p className="text-sm font-bold text-on-surface">{isRecording ? "Listening to audio input..." : "Ready to record session"}</p>
        <p className="text-xs text-slate-400">Microphone: System Audio (Realtek High Definition)</p>
      </div>
    </Card>
  );
}
