import type { LeaveStatus } from "@/lib/leave";

const styles: Record<LeaveStatus, string> = {
  approved: "bg-emerald-100 text-emerald-700",
  pending: "bg-amber-100 text-amber-700",
  rejected: "bg-rose-100 text-rose-700",
};

export default function LeaveStatusBadge({ status }: { status: LeaveStatus }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold capitalize ${styles[status]}`}>
      {status}
    </span>
  );
}