"use client";

import { useState } from "react";
import { Clock, Timer, Coffee, Heart } from "lucide-react";
import StatCard from "@/components/attendance/StatCard";
import AttendanceCalendar from "@/components/attendance/AttendanceCalendar";

export default function AttendancePage() {
  const [isCheckedIn, setIsCheckedIn] = useState(true);
  const [checkInTime] = useState("09:12 AM"); // set once when they actually check in

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const handleToggleCheck = () => {
    // TODO: call your check-in/check-out API here
    setIsCheckedIn((prev) => !prev);
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink-900">Attendance</h1>
          <p className="mt-1 text-sm text-ink-500">{today}</p>
        </div>
        <div className="flex shrink-0 gap-2.5">
          <button className="rounded-lg border border-ink-200 bg-white px-4 py-2 text-xs font-semibold text-ink-700 hover:bg-ink-50">
            View history
          </button>
          <button
            onClick={handleToggleCheck}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700"
          >
            {isCheckedIn ? "Check Out" : "Check In"}
          </button>
        </div>
      </div>

      {/* Stat row */}
      <div className="mb-5 grid grid-cols-4 gap-4">
        <StatCard
          icon={<Clock className="h-4 w-4 text-emerald-600" />}
          iconBg="bg-emerald-100"
          value={checkInTime}
          label="Checked in"
        />
        <StatCard
          icon={<Timer className="h-4 w-4 text-indigo-600" />}
          iconBg="bg-indigo-100"
          value="6h 42m"
          label="Worked today"
        />
        <StatCard
          icon={<Coffee className="h-4 w-4 text-amber-600" />}
          iconBg="bg-amber-100"
          value="32 min"
          label="Break time"
        />
        <StatCard
          icon={<Heart className="h-4 w-4 text-violet-600" />}
          iconBg="bg-violet-100"
          value="Office"
          label="Work location"
        />
      </div>

      {/* Month calendar */}
      <div className="rounded-2xl border border-ink-100 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-bold text-ink-900">This Month</h2>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
            96% attendance
          </span>
        </div>
        <AttendanceCalendar />
      </div>
    </div>
  );
}