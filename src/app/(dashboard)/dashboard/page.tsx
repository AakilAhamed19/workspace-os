const stats = [
  {
    label: "Open tasks",
    value: "7",
    trend: "+2 today",
    icon: "grid",
    accent: "bg-indigo-100 text-indigo-600",
  },
  {
    label: "PRs in review",
    value: "3",
    trend: "1 approved",
    icon: "bars",
    accent: "bg-violet-100 text-violet-600",
  },
  {
    label: "Hours logged (wk)",
    value: "34.5h",
    trend: "on track",
    icon: "clock",
    accent: "bg-emerald-100 text-emerald-600",
  },
  {
    label: "Unread mentions",
    value: "5",
    trend: "2 urgent",
    icon: "chat",
    accent: "bg-amber-100 text-amber-600",
  },
];

const schedule = [
  { title: "Daily standup", time: "9:30 AM" },
  { title: "1:1 with manager", time: "11:00 AM" },
  { title: "Sprint 24 review", time: "3:00 PM" },
];

const announcements = [
  {
    title: "Q3 All-Hands scheduled for Aug 20",
    detail: "Posted by People Ops - 2 days ago",
  },
  {
    title: "New wellness benefit: therapy reimbursement",
    detail: "Posted by HR - 4 days ago",
  },
  {
    title: "Office closed Aug 15 for Independence Day",
    detail: "Posted by Admin - 5 days ago",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-5">
      <section className="relative overflow-hidden rounded-[28px] bg-linear-to-br from-indigo-700 via-violet-700 to-violet-500 px-7 py-6 text-white shadow-[0_20px_45px_rgba(91,79,224,0.18)] md:px-8 md:py-7">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute right-10 top-8 h-24 w-24 rounded-full bg-white/10 blur-2xl" />

        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-[1.8rem] font-extrabold leading-tight tracking-tight md:text-[2rem]">
              Good morning, Aakil  <span aria-hidden>&#128075;</span>
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/88 md:text-base">
              You have 4 tasks due today and a sprint review at 3:00 PM. Let&apos;s make it count.
            </p>
          </div>

          <div className="text-left lg:text-right">
            <div className="text-4xl font-extrabold tracking-tight md:text-5xl">
              27&deg;C
            </div>
            <div className="mt-1 text-sm font-medium text-white/85">
              Bengaluru - Partly cloudy
            </div>
          </div>
        </div>

        <div className="relative mt-8 grid gap-6 sm:grid-cols-3">
          <Metric label="Worked today" value="6h 42m" />
          <Metric label="Tasks due" value="4" />
          <Metric label="Meetings left" value="2" />
          <Metric label="Sprint on track" value="92%" />
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <article
            key={stat.label}
            className="min-h-37.5 rounded-xl border border-ink-100 bg-white px-5 py-5 shadow-[0_2px_8px_rgba(15,20,36,0.05)]"
          >
            <div className="flex items-start justify-between">
              <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${stat.accent}`}>
                <StatIcon kind={stat.icon} />
              </div>
              <span className="text-emerald-600" aria-hidden>
                &uarr;
              </span>
            </div>
            <div className="mt-9 text-[2rem] font-extrabold leading-none tracking-tight">
              {stat.value}
            </div>
            <div className="mt-2 text-sm text-ink-600">
              {stat.label} - {stat.trend}
            </div>
          </article>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[2.1fr_1fr]">
        <article className="overflow-hidden rounded-xl border border-ink-100 bg-white shadow-[0_2px_8px_rgba(15,20,36,0.05)]">
          <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
            <h2 className="text-base font-bold text-ink-900">Today&apos;s Schedule</h2>
            <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
              View calendar
            </button>
          </div>

          <div className="divide-y divide-ink-100">
            {schedule.map((item) => (
              <div key={item.title} className="flex items-center gap-4 px-5 py-5">
                <div className="flex-1">
                  <div className="text-sm font-semibold text-ink-900">{item.title}</div>
                </div>
                <div className="text-sm text-ink-500">{item.time}</div>
              </div>
            ))}
          </div>
        </article>

        <article className="overflow-hidden rounded-xl border border-ink-100 bg-white shadow-[0_2px_8px_rgba(15,20,36,0.05)]">
          <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
            <h2 className="text-base font-bold text-ink-900">Announcements</h2>
            <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
              View all
            </button>
          </div>

          <div className="space-y-4 px-5 py-5">
            {announcements.map((item) => (
              <div key={item.title} className="rounded-2xl border border-ink-100 bg-ink-50/60 px-4 py-4">
                <div className="text-sm font-semibold text-ink-900">{item.title}.</div>
                <div className="mt-1 text-sm text-ink-500">{item.detail}</div>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[2rem] font-extrabold leading-none tracking-tight">{value}</div>
      <div className="mt-2 text-sm text-white/82">{label}</div>
    </div>
  );
}

function StatIcon({ kind }: { kind: string }) {
  switch (kind) {
    case "grid":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
          <path
            d="M5 5h6v6H5V5zm8 0h6v6h-6V5zM5 13h6v6H5v-6zm8 0h6v6h-6v-6z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "bars":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
          <path d="M6 18V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M12 18V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M18 18v-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "clock":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />
          <path d="M12 8v4l3 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
          <path d="M7 12h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M12 7v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}
