import { attendanceCalendar, weekDays, type DayStatus } from "@/lib/attendance";

const statusStyles: Record<DayStatus, string> = {
  present: "bg-emerald-100 text-emerald-700",
  absent: "bg-rose-100 text-rose-700",
  empty: "bg-ink-50 text-ink-300",
};

export default function AttendanceCalendar() {
  // August 1, 2026 falls on a Saturday — so the first 5 grid cells (Mon-Fri) are empty
  const leadingBlanks = 5;

  return (
    <div>
      {/* Weekday header row */}
      <div className="grid grid-cols-7 gap-2 pb-2">
        {weekDays.map((day) => (
          <div key={day} className="text-center text-xs font-bold text-ink-400">
            {day}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7 gap-2">
        {/* empty placeholder cells before the 1st */}
        {Array.from({ length: leadingBlanks }).map((_, i) => (
          <div key={`blank-${i}`} />
        ))}

        {attendanceCalendar.map((day) => (
          <div
            key={day.date}
            className={`flex aspect-square items-center justify-center rounded-xl text-sm font-bold ${statusStyles[day.status]}`}
          >
            {day.date}
          </div>
        ))}
      </div>
    </div>
  );
}