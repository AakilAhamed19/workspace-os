interface LeaveBalanceCardProps {
  label: string;
  used: number;
  total: number;
  color: string;
}

export default function LeaveBalanceCard({ label, used, total, color }: LeaveBalanceCardProps) {
  const remaining = total - used;
  const percentUsed = (used / total) * 100;

  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-ink-500">{label}</span>
        <span className="text-xs font-bold text-ink-900">{remaining} left</span>
      </div>
      <div className="mt-3 text-2xl font-extrabold text-ink-900">
        {used}<span className="text-sm font-medium text-ink-400">/{total}</span>
      </div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-ink-100">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${percentUsed}%` }} />
      </div>
    </div>
  );
}