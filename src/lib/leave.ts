// src/lib/leave.ts
export type LeaveStatus = "pending" | "approved" | "rejected";
export type LeaveType = "sick" | "casual" | "earned" | "unpaid";

export interface LeaveRequest {
  id: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  appliedOn: string;
}

export const leaveBalance = {
  sick: { used: 3, total: 12 },
  casual: { used: 5, total: 12 },
  earned: { used: 2, total: 15 },
};

export const leaveRequests: LeaveRequest[] = [
  { id: "1", type: "casual", startDate: "2026-08-14", endDate: "2026-08-16", days: 3, reason: "Family function", status: "approved", appliedOn: "2026-08-01" },
  { id: "2", type: "sick", startDate: "2026-08-20", endDate: "2026-08-20", days: 1, reason: "Fever", status: "pending", appliedOn: "2026-08-19" },
  { id: "3", type: "earned", startDate: "2026-09-02", endDate: "2026-09-05", days: 4, reason: "Personal trip", status: "pending", appliedOn: "2026-08-18" },
];