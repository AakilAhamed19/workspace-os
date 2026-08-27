"use client";

import { useState } from "react";
import { leaveBalance, leaveRequests as initialRequests, type LeaveRequest, type LeaveType } from "@/lib/leave";
import LeaveBalanceCard from "@/components/leave/LeaveBalanceCard";
import LeaveStatusBadge from "@/components/leave/LeaveStatusBadge";
import ApplyLeaveModal from "@/components/leave/ApplyLeaveModal";

export default function LeavePage() {
  const [requests, setRequests] = useState<LeaveRequest[]>(initialRequests);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleApply = (data: { type: LeaveType; startDate: string; endDate: string; reason: string }) => {
    const days = Math.round(
      (new Date(data.endDate).getTime() - new Date(data.startDate).getTime()) / 86400000
    ) + 1;

    const newRequest: LeaveRequest = {
      id: crypto.randomUUID(),
      ...data,
      days,
      status: "pending",
      appliedOn: new Date().toISOString().split("T")[0],
    };

    // TODO: POST to your leave API
    setRequests((prev) => [newRequest, ...prev]);
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink-900">Leave Management</h1>
          <p className="mt-1 text-sm text-ink-500">{requests.filter((r) => r.status === "pending").length} pending requests</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700"
        >
          + New
        </button>
      </div>

      <div className="mb-5 grid grid-cols-3 gap-4">
        <LeaveBalanceCard label="Sick Leave" used={leaveBalance.sick.used} total={leaveBalance.sick.total} color="bg-rose-500" />
        <LeaveBalanceCard label="Casual Leave" used={leaveBalance.casual.used} total={leaveBalance.casual.total} color="bg-indigo-500" />
        <LeaveBalanceCard label="Earned Leave" used={leaveBalance.earned.used} total={leaveBalance.earned.total} color="bg-emerald-500" />
      </div>

      <div className="rounded-2xl border border-ink-100 bg-white shadow-sm">
        <div className="border-b border-ink-100 px-5 py-4 text-sm font-bold text-ink-900">My Requests</div>

        {requests.length === 0 ? (
          <div className="px-5 py-10 text-center text-sm text-ink-400">No leave requests yet.</div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-ink-100 bg-ink-50 text-left text-[11px] font-bold uppercase tracking-wide text-ink-400">
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3">Dates</th>
                <th className="px-5 py-3">Days</th>
                <th className="px-5 py-3">Reason</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req.id} className="border-b border-ink-100 text-sm last:border-b-0 hover:bg-ink-50">
                  <td className="px-5 py-3.5 font-medium capitalize text-ink-900">{req.type}</td>
                  <td className="px-5 py-3.5 text-ink-600">{req.startDate} → {req.endDate}</td>
                  <td className="px-5 py-3.5 text-ink-600">{req.days}</td>
                  <td className="px-5 py-3.5 text-ink-600">{req.reason}</td>
                  <td className="px-5 py-3.5"><LeaveStatusBadge status={req.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <ApplyLeaveModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={handleApply} />
    </div>
  );
}