"use client";

import { useState } from "react";
import { X } from "lucide-react";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import type { LeaveType } from "@/lib/leave";

export default function ApplyLeaveModal({
  isOpen,
  onClose,
  onSubmit,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { type: LeaveType; startDate: string; endDate: string; reason: string }) => void;
}) {
  const [type, setType] = useState<LeaveType>("casual");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ type, startDate, endDate, reason });
    setType("casual");
    setStartDate("");
    setEndDate("");
    setReason("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-ink-100 px-6 py-4">
          <h2 className="text-lg font-extrabold text-ink-900">Apply for Leave</h2>
          <button onClick={onClose} className="text-ink-400 hover:text-ink-900"><X className="h-5 w-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 px-6 py-6">
          <Select
            label="Leave Type" required value={type}
            onChange={(e) => setType(e.target.value as LeaveType)}
            options={[
              { value: "casual", label: "Casual Leave" },
              { value: "sick", label: "Sick Leave" },
              { value: "earned", label: "Earned Leave" },
              { value: "unpaid", label: "Unpaid Leave" },
            ]}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Start Date" type="date" required value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            <Input label="End Date" type="date" required value={endDate} onChange={(e) => setEndDate(e.target.value)} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-ink-700">Reason</label>
            <textarea
              value={reason} onChange={(e) => setReason(e.target.value)} required rows={3}
              placeholder="Briefly describe your reason"
              className="w-full rounded-md border border-ink-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
          <Button type="submit" fullWidth className="mt-2">Submit Request</Button>
        </form>
      </div>
    </div>
  );
}