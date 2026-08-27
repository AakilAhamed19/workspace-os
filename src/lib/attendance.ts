// src/lib/attendance.ts
export type DayStatus = "present" | "absent" | "empty";

export interface AttendanceDay {
  date: number;
  status: DayStatus;
}

// Mock data for August — later this comes from your API
export const attendanceCalendar: AttendanceDay[] = [
  { date: 1, status: "present" }, { date: 2, status: "present" }, { date: 3, status: "present" },
  { date: 4, status: "present" }, { date: 5, status: "present" }, { date: 6, status: "present" },
  { date: 7, status: "present" }, { date: 8, status: "present" }, { date: 9, status: "present" },
  { date: 10, status: "present" }, { date: 11, status: "present" }, { date: 12, status: "present" },
  { date: 13, status: "present" }, { date: 14, status: "present" }, { date: 15, status: "present" },
  { date: 16, status: "absent" }, { date: 17, status: "present" }, { date: 18, status: "absent" },
  { date: 19, status: "present" }, { date: 20, status: "present" }, { date: 21, status: "absent" },
  { date: 22, status: "present" }, { date: 23, status: "present" }, { date: 24, status: "present" },
  { date: 25, status: "present" }, { date: 26, status: "empty" }, { date: 27, status: "present" },
  { date: 28, status: "present" }, { date: 29, status: "absent" }, { date: 30, status: "present" },
  { date: 31, status: "present" },
];

export const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];