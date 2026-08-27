"use client";

import { useState } from "react";

export default function Topbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="flex h-15 shrink-0 items-center gap-4 border-b border-ink-100 bg-white px-5">
      <div className="text-sm text-ink-400">
        <b className="text-ink-900">Dashboard</b>
      </div>

      <div className="flex max-w-105 flex-1 items-center gap-2 rounded-lg border border-ink-100 bg-ink-50 px-3 py-2 text-ink-400">
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth={2} />
          <path d="M21 21l-4.3-4.3" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
        </svg>
        <span className="text-xs">Search everything...</span>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <button className="flex h-8.5 items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 text-xs font-semibold text-white hover:bg-indigo-700">
          + Create
        </button>

        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-7.5 w-7.5 items-center justify-center rounded-full bg-linear-to-br from-violet-500 to-indigo-500 text-xs font-bold text-white"
          >
            RN
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-[calc(100%+8px)] w-56 rounded-xl border border-ink-100 bg-white p-2 shadow-xl">
              <div className="border-b border-ink-100 px-2.5 pb-3 pt-1">
                <div className="text-sm font-bold">Riya Nair</div>
                <div className="text-xs text-ink-400">riya.nair@acme.com</div>
              </div>
              <button className="mt-1 w-full rounded-md px-2.5 py-2 text-left text-sm hover:bg-ink-50">
                Account settings
              </button>
              <button className="w-full rounded-md px-2.5 py-2 text-left text-sm text-rose-600 hover:bg-ink-50">
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}


