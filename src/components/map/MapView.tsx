"use client";

import { LayerTogglePanel } from "./LayerTogglePanel";

export function MapView() {
  return (
    <div className="flex-1 relative bg-[#f0f2f5] min-h-[800px] h-[calc(100vh-8rem)] rounded-l-2xl overflow-hidden border border-slate-200">
      {/* Map Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center grayscale-[0.2] opacity-80" 
        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA0To-bkYN8jWZcImOMUgKkSGx71subdkdHtSSXyw0eXb4tM5qAAR6TBd61Mp06ietgHdEsa701dH7ltn7lkqXmg1Yfj1IESETwd61jdvZ4rVc_MwRXaKi4TYGMf_mdBFwh4N4f59fOKh_ahTYRv28IhvyAoGNMqs9sEo7vAUvRHdMnhWyCv8FBxlmAySN3SMCmPnjRmzWomrooDM9oEklV-FjWVWosGigPvrS0zSN9jOLAu_Usp9PTjMalnsJqr3NjblmCjZEn0Ng')" }}
      ></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(13,27,42,0.05)_100%)] pointer-events-none"></div>

      {/* Visual Overlays */}
      <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-primary-container/40 blur-[80px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-error/20 blur-[100px] rounded-full pointer-events-none"></div>
      
      {/* Fake Traffic Lines */}
      <div className="absolute top-1/2 left-0 w-full h-[6px] bg-[#16A34A]/40 -rotate-12 blur-[1px] pointer-events-none transform -translate-y-20"></div>
      <div className="absolute top-[45%] left-0 w-full h-[6px] bg-[#DC2626]/60 rotate-6 blur-[1px] pointer-events-none transform translate-y-20"></div>

      {/* Marker - Crowd */}
      <div className="absolute top-1/2 left-[45%] flex flex-col items-center">
        <div className="w-10 h-10 bg-[#0D1B2A] rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white shadow-xl">12</div>
        <div className="w-1 h-2 bg-[#0D1B2A]"></div>
      </div>

      {/* Marker - Incident */}
      <div className="absolute top-[38%] left-[52%]">
        <span className="material-symbols-outlined text-secondary drop-shadow-md text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>location_on</span>
      </div>

      {/* Location Popup Overlay */}
      <div className="absolute top-[42%] left-[46%] z-30 translate-x-4">
        <div className="bg-white rounded-xl shadow-xl p-4 min-w-[220px] border border-surface-container">
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Ward 12</p>
              <h4 className="text-sm font-bold text-[#0D1B2A]">Naya Chowk</h4>
            </div>
            <span className="material-symbols-outlined text-slate-300 text-sm cursor-pointer hover:text-slate-600">close</span>
          </div>
          <div className="flex gap-4 mb-3">
            <div>
              <p className="text-[10px] text-slate-500">Traffic</p>
              <p className="text-xs font-bold text-error">HIGH</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500">Crowd</p>
              <p className="text-xs font-bold text-on-surface">85%</p>
            </div>
          </div>
          <button className="w-full block text-center py-2 bg-primary-container/10 text-primary font-bold text-xs rounded-lg hover:bg-primary-container/20 transition-colors">
            View AI Details
          </button>
        </div>
      </div>

      <LayerTogglePanel />
    </div>
  );
}
