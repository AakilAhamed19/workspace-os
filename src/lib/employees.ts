// src/lib/employees.ts
export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  status: "online" | "away" | "offline";
  skills: string[];
  avatarColor: string;
}

export const employees: Employee[] = [
  { id: "1", name: "Priya Malhotra", role: "Design Lead", department: "Design", status: "online", skills: ["Figma", "Design Systems"], avatarColor: "bg-violet-500" },
  { id: "2", name: "Sanjay Kumar", role: "Backend Engineer", department: "Engineering", status: "online", skills: ["Go", "PostgreSQL"], avatarColor: "bg-emerald-500" },
  { id: "3", name: "Aditya Thakur", role: "Frontend Engineer", department: "Engineering", status: "away", skills: ["React", "TypeScript"], avatarColor: "bg-amber-500" },
  { id: "4", name: "Nisha Verma", role: "Brand Designer", department: "Design", status: "online", skills: ["Illustration"], avatarColor: "bg-rose-500" },
  { id: "5", name: "Kavya Iyer", role: "Talent Lead", department: "People", status: "offline", skills: ["Sourcing"], avatarColor: "bg-sky-500" },
  { id: "6", name: "Arjun Rao", role: "Finance Controller", department: "Finance", status: "online", skills: ["Excel", "SAP"], avatarColor: "bg-indigo-500" },
  { id: "7", name: "Neha Verma", role: "HRBP", department: "People", status: "online", skills: ["Policy"], avatarColor: "bg-rose-500" },
  { id: "8", name: "Dev Patel", role: "SWE Intern", department: "Engineering", status: "away", skills: ["Python"], avatarColor: "bg-slate-400" },
];