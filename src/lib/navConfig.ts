// src/lib/navConfig.ts
import {
  LayoutDashboard,
  Building2,
  Users,
  Clock,
  Heart,
  Wallet,
  MessageSquare,
  Video,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

export interface NavSection {
  title: string | null;
  items: NavItem[];
}

export const navSections: NavSection[] = [
  {
    title: null,
    items: [{ id: "dashboard", label: "Dashboard", href: "/dashboard", icon: LayoutDashboard }],
  },
  {
    title: "Workspace",
    items: [
      { id: "org", label: "Organization", href: "/organization", icon: Building2 },
      { id: "directory", label: "Employees", href: "/directory", icon: Users },
    ],
  },
  {
    title: "HR",
    items: [
      { id: "attendance", label: "Attendance", href: "/attendance", icon: Clock },
      { id: "leave", label: "Leave", href: "/leave", icon: Heart, badge: "2" },
      { id: "payroll", label: "Payroll", href: "/payroll", icon: Wallet },
    ],
  },
  {
    title: "Collaboration",
    items: [
      { id: "chat", label: "Chat", href: "/chat", icon: MessageSquare, badge: "5" },
      { id: "meetings", label: "Meetings", href: "/meetings", icon: Video },
    ],
  },
];