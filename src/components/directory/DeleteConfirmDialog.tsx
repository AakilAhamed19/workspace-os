"use client";

import { AlertTriangle } from "lucide-react";
import Button from "@/components/ui/Button";

export default function DeleteConfirmDialog({
  name,
  onConfirm,
  onCancel,
}: {
  name: string | null;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!name) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6"
      onClick={(e) => e.target === e.currentTarget && onCancel()}
    >
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-xl">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-rose-600">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <h3 className="text-base font-bold text-ink-900">Remove {name}?</h3>
        <p className="mt-1.5 text-sm text-ink-500">
          This will permanently remove them from the employee directory. This action cannot be undone.
        </p>
        <div className="mt-6 flex gap-3">
          <Button variant="secondary" fullWidth onClick={onCancel}>Cancel</Button>
          <Button variant="primary" fullWidth onClick={onConfirm} className="bg-rose-600! hover:bg-rose-700!">
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}