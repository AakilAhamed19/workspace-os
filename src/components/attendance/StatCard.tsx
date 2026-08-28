import { ReactNode } from "react";

interface StatCardProps {
  icon: ReactNode;
  iconBg: string;
  value: string;
  
  
  label: string;
}

export default function StatCard({ icon, iconBg, value, label }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-5 shadow-sm">
      <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${iconBg}`}>
        {icon}
      </div>
      <div className="text-2xl font-extrabold text-ink-900">{value}</div>
      <div className="mt-0.5 text-xs font-medium text-ink-500">{label}</div>
    </div>
  );
}