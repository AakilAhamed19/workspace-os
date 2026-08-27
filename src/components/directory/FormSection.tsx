import { ReactNode } from "react";

interface FormSectionProps {
  icon: ReactNode;
  iconBg: string;
  title: string;
  children: ReactNode;
}

// A consistent "icon + title" header above every form section
// (Personal Details, Identity Information, Employment Details, etc.)
export default function FormSection({ icon, iconBg, title, children }: FormSectionProps) {
  return (
    <div className="border-t border-ink-100 pt-6 first:border-t-0 first:pt-0">
      <div className="mb-4 flex items-center gap-2">
        <div className={`flex h-7 w-7 items-center justify-center rounded-md ${iconBg}`}>
          {icon}
        </div>
        <h3 className="text-sm font-bold text-ink-900">{title}</h3>
      </div>
      <div className="grid grid-cols-2 gap-x-5 gap-y-4">{children}</div>
    </div>
  );
}