"use client";

import { X, Mail, Phone, Briefcase, Building2 } from "lucide-react";
import type { Employee } from "@/lib/employees";

function getInitials(name: string) {
  return name.split(" ").map((w) => w[0]).join("").toUpperCase();
}

export default function ViewEmployeeModal({
  employee,
  onClose,
}: {
  employee: Employee | null;
  onClose: () => void;
}) {
  if (!employee) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-5 flex justify-end">
          <button onClick={onClose} className="text-ink-400 hover:text-ink-900">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-col items-center gap-3 text-center">
          <div className={`flex h-16 w-16 items-center justify-center rounded-full text-lg font-bold text-white ${employee.avatarColor}`}>
            {getInitials(employee.name)}
          </div>
          <div>
            <div className="text-base font-bold text-ink-900">{employee.name}</div>
            <div className="text-sm text-ink-500">{employee.role}</div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-ink-100 pt-5">
          <div className="flex items-center gap-2.5 text-sm text-ink-700">
            <Building2 className="h-4 w-4 text-ink-400" /> {employee.department}
          </div>
          <div className="flex items-center gap-2.5 text-sm text-ink-700">
            <Mail className="h-4 w-4 text-ink-400" /> {employee.name.toLowerCase().replace(" ", ".")}@acme.com
          </div>
          <div className="flex items-center gap-2.5 text-sm text-ink-700">
            <Briefcase className="h-4 w-4 text-ink-400" /> Status: {employee.status}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {employee.skills.map((skill) => (
            <span key={skill} className="rounded-full bg-ink-100 px-2.5 py-1 text-[11px] font-semibold text-ink-500">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}