"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: "dashboard" },
  { name: "Map", href: "/map", icon: "map" },
  { name: "News Intelligence", href: "/news", icon: "newspaper" },
  { name: "Speech Drafting", href: "/speech", icon: "edit_document" },
  { name: "Documents", href: "/documents", icon: "folder_open" },
  { name: "Meetings", href: "/meetings", icon: "mic" },
  { name: "Analytics", href: "/analytics", icon: "analytics" },
  { name: "Complaints", href: "/complaints", icon: "feedback" },
  { name: "Schemes", href: "/schemes", icon: "inventory_2" },
  { name: "Schedule", href: "/schedule", icon: "calendar_month" },
  { name: "AI Chatbot", href: "/chatbot", icon: "smart_toy" },
  { name: "Settings", href: "/settings", icon: "settings" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-surface-container-high z-50 flex flex-col p-6 overflow-y-auto no-scrollbar">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-8 h-8 rounded-lg bg-primary-container flex items-center justify-center">
          <span className="material-symbols-outlined text-on-primary-container" data-icon="rocket_launch">rocket_launch</span>
        </div>
        <h1 className="text-xl font-black text-on-surface tracking-tight">AI Co-Pilot</h1>
      </div>

      <nav className="flex-1 flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
                isActive
                  ? "bg-primary-container text-on-primary-container shadow-sm"
                  : "text-slate-500 hover:bg-surface-container hover:text-on-surface"
              )}
            >
              <span className="material-symbols-outlined text-lg" data-icon={item.icon}>{item.icon}</span>
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 border-t border-surface-container">
        <div className="flex items-center gap-3 px-2">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjYmb8iYDSuOzqccBzPHVg3QBp59fbcikGMbKPG1vabn_DKbWMrR-y8pbetQd9AjUu4Nvu1Xq9IzcJ_8i39f40wr8e13K4P3nlKhsM0J8eL-Cv1xPX-73rpIG5ajW2zipyn9AVjJtXyUHyYPytxBcQV47E9zzpBlb8c_ZTlibqV-JihIDatnF1RKtGruVqG0CjGbIxZPKBgFFF3qAJ_LQ6gqQv3qArMlbzDJI6rda9uMFps5jox0elE6aM_ujwRL8fe6SQpgU-B4M"
            alt="Profile"
            className="w-10 h-10 rounded-xl object-cover"
          />
          <div>
            <p className="text-xs font-black text-on-surface">Navneet Pratap</p>
            <p className="text-[10px] text-slate-400 font-bold uppercase">Administrator</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
