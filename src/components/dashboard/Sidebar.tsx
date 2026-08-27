"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, PanelLeftClose } from "lucide-react";
import { navSections } from "@/lib/navConfig";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-64 flex-shrink-0 flex-col border-r border-ink-100 bg-white">
      {/* Brand */}
      <div className="flex h-[60px] items-center gap-2.5 border-b border-ink-100 px-5">
        <div className="flex h-[30px] w-[30px] items-center justify-center rounded-[9px] bg-gradient-to-br from-indigo-500 to-violet-600">
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
            <path d="M4 4h7v7H4V4zM13 4h7v7h-7V4zM4 13h7v7H4v-7zM13 13h7v7h-7v-7z" stroke="#fff" strokeWidth={2} strokeLinejoin="round" />
          </svg>
        </div>
        <span className="text-[15.5px] font-extrabold tracking-tight">
          Workspace<span className="text-indigo-500">OS</span>
        </span>
      </div>

      {/* Workspace switcher */}
      <button className="mx-3.5 mt-3 flex items-center gap-2.5 rounded-lg border border-ink-100 bg-ink-50 px-2.5 py-2 hover:border-ink-200">
        <div className="flex h-[26px] w-[26px] items-center justify-center rounded-md bg-indigo-600 text-[11px] font-bold text-white">
          AC
        </div>
        <div className="flex-1 text-left">
          <div className="text-xs font-semibold">Acme Corp</div>
          <div className="text-[11px] text-ink-400">Enterprise plan</div>
        </div>
        <ChevronDown className="h-3.5 w-3.5 text-ink-400" />
      </button>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-3">
        {navSections.map((section, i) => (
          <div key={i} className="mt-4 first:mt-2">
            {section.title && (
              <div className="px-2.5 pb-1.5 text-[10.5px] font-bold uppercase tracking-wide text-ink-400">
                {section.title}
              </div>
            )}
            <div className="flex flex-col gap-0.5">
              {section.items.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon; // capitalized so JSX treats it as a component
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13.3px] font-medium transition-colors ${
                      isActive
                        ? "bg-indigo-50 font-semibold text-indigo-600"
                        : "text-ink-500 hover:bg-ink-50 hover:text-ink-900"
                    }`}
                  >
                    <Icon className={`h-[17px] w-[17px] ${isActive ? "text-indigo-500" : "text-ink-400"}`} />
                    <span className="flex-1">{item.label}</span>
                    {item.badge && (
                      <span className="rounded-full bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-600">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Collapse footer */}
      <div className="border-t border-ink-100 p-3">
        <button className="flex w-full items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold text-ink-400 hover:bg-ink-50">
          <PanelLeftClose className="h-4 w-4" />
          Collapse
        </button>
      </div>
    </aside>
  );
}