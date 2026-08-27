"use client";

import { useState } from "react";
import { MoreHorizontal, Eye, Pencil, Trash2 } from "lucide-react";
import type { Employee } from "@/lib/employees";

const statusColor: Record<Employee["status"], string> = {
  online: "bg-emerald-500",
  away: "bg-amber-500",
  offline: "bg-ink-300",
};

function getInitials(name: string) {
  return name.split(" ").map((word) => word[0]).join("").toUpperCase();
}

interface EmployeeCardProps {
  employee: Employee;
  onView: (employee: Employee) => void;
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
  onMessage: (employee: Employee) => void;
}

export default function EmployeeCard({
  employee,
  onView,
  onEdit,
  onDelete,
  onMessage,
}: EmployeeCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative flex flex-col items-center gap-3 rounded-2xl border border-ink-100 bg-white p-5 text-center shadow-sm transition-shadow hover:shadow-md">
      <div className="relative">
        <div className={`flex h-14 w-14 items-center justify-center rounded-full text-base font-bold text-white ${employee.avatarColor}`}>
          {getInitials(employee.name)}
        </div>
        <span className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white ${statusColor[employee.status]}`} />
      </div>

      <button onClick={() => onView(employee)} className="hover:underline">
        <div className="text-sm font-bold text-ink-900">{employee.name}</div>
        <div className="text-xs text-ink-500">{employee.role}</div>
      </button>

      <div className="flex flex-wrap justify-center gap-1.5">
        {employee.skills.map((skill) => (
          <span key={skill} className="rounded-full bg-ink-100 px-2.5 py-1 text-[11px] font-semibold text-ink-500">
            {skill}
          </span>
        ))}
      </div>

      <div className="flex w-full gap-2">
        <button
          onClick={() => onMessage(employee)}
          className="flex-1 rounded-lg border border-ink-200 py-2 text-xs font-semibold text-ink-700 hover:bg-ink-50"
        >
          Message
        </button>

        {/* --- dropdown trigger + menu --- */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen((open) => !open)}
            className="flex items-center justify-center rounded-lg border border-ink-200 px-2.5 py-2 hover:bg-ink-50"
          >
            <MoreHorizontal className="h-4 w-4 text-ink-400" />
          </button>

          {menuOpen && (
            <>
              {/* invisible backdrop closes the menu on outside click */}
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
              <div className="absolute right-0 top-[calc(100%+6px)] z-20 w-40 rounded-xl border border-ink-100 bg-white p-1.5 shadow-xl">
                <button
                  onClick={() => { setMenuOpen(false); onView(employee); }}
                  className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-xs font-medium text-ink-700 hover:bg-ink-50"
                >
                  <Eye className="h-3.5 w-3.5 text-ink-400" /> View
                </button>
                <button
                  onClick={() => { setMenuOpen(false); onEdit(employee); }}
                  className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-xs font-medium text-ink-700 hover:bg-ink-50"
                >
                  <Pencil className="h-3.5 w-3.5 text-ink-400" /> Edit
                </button>
                <button
                  onClick={() => { setMenuOpen(false); onDelete(employee); }}
                  className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-xs font-medium text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}