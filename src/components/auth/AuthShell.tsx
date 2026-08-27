import type { ReactNode } from "react";

interface AuthShellProps {
  children: ReactNode;
}

export default function AuthShell({ children }: AuthShellProps) {
  return (
    <div className="flex min-h-screen w-full">
      <div className="relative hidden overflow-hidden bg-linear-to-br from-indigo-600 to-violet-600 p-10 text-white md:flex md:w-[45%] md:flex-col md:justify-between lg:w-[40%]">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />

        <div className="relative z-10 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-[9px] bg-white/15">
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
              <path
                d="M4 4h7v7H4V4zM13 4h7v7h-7V4zM4 13h7v7H4v-7zM13 13h7v7h-7v-7z"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-extrabold leading-snug">
              Everything your team needs, in one place.
            </h2>
            <p className="mt-3 max-w-sm text-sm text-white/80">
              Projects, HR, chat, and analytics unified into a single workspace
              built for modern teams.
            </p>
          </div>
        </div>

        <p className="relative z-10 text-xs text-white/60">
          Copyright {new Date().getFullYear()} Workspace OS
        </p>
      </div>

      <div className="flex flex-1 items-center justify-center bg-ink-50 px-6 py-12">
        <div className="w-full max-w-100">{children}</div>
      </div>
    </div>
  );
}
