"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

declare global {
  interface Window {
    // Mappls SDK global namespace
    mappls: {
      Map: new (container: string | HTMLElement, options: object) => MapplsMapInstance;
      setToken: (token: string, callback: () => void) => void;
      [key: string]: unknown;
    };
  }
}

interface MapplsMapInstance {
  remove: () => void;
  [key: string]: unknown;
}

export function MapMyIndiaView({ className }: { className?: string }) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<MapplsMapInstance | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [sdkReady, setSdkReady] = useState(false);

  const apiKey = process.env.NEXT_PUBLIC_MMI_API_KEY;

  const initializeMap = () => {
    if (!mapRef.current || mapInstanceRef.current || !window.mappls) return;

    window.mappls.setToken(apiKey || "", () => {
      const map = new window.mappls.Map(mapRef.current!, {
        center: [82.9739, 25.3176], // Varanasi, India [lng, lat]
        zoom: 13,
        search: false,
        zoomControl: true,
        location: false,
      });
      mapInstanceRef.current = map;
      setMapLoaded(true);
    });
  };

  const handleSdkLoad = () => {
    setSdkReady(true);
    initializeMap();
  };

  useEffect(() => {
    if (sdkReady && window.mappls) {
      initializeMap();
    }
  }, [sdkReady]);

  if (!apiKey || apiKey === "YOUR_MAPMYINDIA_REST_KEY_HERE") {
    return (
      <div className="flex-1 min-h-[500px] flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl border border-dashed border-slate-300 p-10 text-center">
        <span className="material-symbols-outlined text-5xl text-slate-300 mb-4">map</span>
        <p className="text-slate-600 font-black text-lg">MapMyIndia Integration Ready</p>
        <p className="text-sm text-slate-400 mt-2 max-w-sm">
          Add your MapMyIndia REST API key to <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs font-black">.env</code>
        </p>
        <div className="mt-4 bg-white border border-slate-200 rounded-xl p-4 text-left w-full max-w-sm shadow-sm">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Add to .env</p>
          <code className="text-xs font-bold text-primary">NEXT_PUBLIC_MMI_API_KEY = &quot;your_key_here&quot;</code>
        </div>
        <a
          href="https://maps.mapmyindia.com/console/"
          target="_blank"
          rel="noreferrer"
          className="mt-4 text-xs font-bold text-primary hover:underline flex items-center space-x-1"
        >
          <span className="material-symbols-outlined text-sm">open_in_new</span>
          <span>Get your key at mapmyindia.com/console</span>
        </a>
      </div>
    );
  }

  return (
    <div className={`relative flex-1 min-h-[500px] rounded-2xl overflow-hidden shadow-md ${className || ''}`}>
      <Script
        src="https://apis.mapmyindia.com/advancedmaps/v1/js/mappls.js"
        strategy="lazyOnload"
        onLoad={handleSdkLoad}
      />

      <div ref={mapRef} className="w-full h-full min-h-[500px]" />

      {/* Map overlay controls */}
      {mapLoaded && (
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          <div className="bg-white rounded-xl shadow-md px-3 py-2 flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-xs font-black text-slate-600">MapMyIndia Live</span>
          </div>
        </div>
      )}

      {!mapLoaded && (
        <div className="absolute inset-0 bg-slate-100 flex items-center justify-center">
          <div className="text-center">
            <span className="material-symbols-outlined text-4xl text-slate-300 animate-pulse">map</span>
            <p className="text-slate-400 font-bold text-sm mt-2">Loading Constituency Map...</p>
          </div>
        </div>
      )}
    </div>
  );
}
