"use client";

import { useState } from "react";
import { employees as initialEmployees, type Employee } from "@/lib/employees";
import EmployeeCard from "@/components/directory/EmployeeCard";
import AddCandidateModal from "@/components/directory/AddCandidateModal";
import ViewEmployeeModal from "@/components/directory/ViewEmployeeModal";
import DeleteConfirmDialog from "@/components/directory/DeleteConfirmDialog";

export default function DirectoryPage() {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);

  // modal visibility + which employee is currently targeted
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [viewingEmployee, setViewingEmployee] = useState<Employee | null>(null);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [deletingEmployee, setDeletingEmployee] = useState<Employee | null>(null);

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    setIsAddModalOpen(true); // reuse the same modal, in edit mode
  };

  const handleDeleteConfirm = () => {
    if (!deletingEmployee) return;
    // TODO: call your DELETE API here
    setEmployees((prev) => prev.filter((e) => e.id !== deletingEmployee.id));
    setDeletingEmployee(null);
  };

  const handleMessage = (employee: Employee) => {
    // TODO: navigate to chat with this person, e.g. router.push(`/chat/${employee.id}`)
    console.log("Message", employee.name);
  };

  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink-900">Employee Directory</h1>
          <p className="mt-1 text-sm text-ink-500">{employees.length} members across 9 departments</p>
        </div>
        <div className="flex shrink-0 gap-2.5">
          <button className="rounded-lg border border-ink-200 bg-white px-4 py-2 text-xs font-semibold text-ink-700 hover:bg-ink-50">
            Filters
          </button>
          <button
            onClick={() => { setEditingEmployee(null); setIsAddModalOpen(true); }}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700"
          >
            + Add Member
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            employee={employee}
            onView={setViewingEmployee}
            onEdit={handleEdit}
            onDelete={setDeletingEmployee}
            onMessage={handleMessage}
          />
        ))}
      </div>

      <AddCandidateModal
        isOpen={isAddModalOpen}
        onClose={() => { setIsAddModalOpen(false); setEditingEmployee(null); }}
        editingEmployee={editingEmployee}
      />

      <ViewEmployeeModal employee={viewingEmployee} onClose={() => setViewingEmployee(null)} />

      <DeleteConfirmDialog
        name={deletingEmployee?.name ?? null}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeletingEmployee(null)}
      />
    </div>
  );
}