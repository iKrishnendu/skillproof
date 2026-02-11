"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  FolderGit2,
  Plus,
  Settings,
  Briefcase,
  GraduationCap,
} from "lucide-react";

export default function DashboardSidebar({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <aside className="h-full rounded-2xl bg-background p-4 shadow-sm sm:p-5">
      {/* Section label */}
      <div className="mb-4 text-xs font-medium uppercase tracking-wide text-muted-foreground sm:mb-5 sm:text-sm">
        Manage
      </div>

      <nav className="grid grid-cols-1 gap-2 md:gap-1.5">
        <Item
          href="/dashboard"
          active={pathname === "/dashboard"}
          icon={LayoutGrid}
          onNavigate={onNavigate}
        >
          Profile Overview
        </Item>

        <Item
          href="/dashboard/projects"
          active={pathname.startsWith("/dashboard/projects")}
          icon={FolderGit2}
          onNavigate={onNavigate}
        >
          Projects
        </Item>

        <Item
          href="/dashboard/experience"
          active={pathname.startsWith("/dashboard/experience")}
          icon={Briefcase}
          onNavigate={onNavigate}
        >
          Experience
        </Item>

        <Item
          href="/dashboard/education"
          active={pathname.startsWith("/dashboard/education")}
          icon={GraduationCap}
          onNavigate={onNavigate}
        >
          Education
        </Item>

        <Item
          href="/project/new"
          active={pathname === "/project/new"}
          icon={Plus}
          onNavigate={onNavigate}
        >
          Add New Project
        </Item>
      </nav>

      <div className="my-5 h-px bg-muted" />

      <Item
        href="/dashboard/settings"
        active={pathname.startsWith("/dashboard/settings")}
        icon={Settings}
        onNavigate={onNavigate}
      >
        Settings
      </Item>
    </aside>
  );
}

function Item({
  href,
  active,
  icon: Icon,
  children,
  onNavigate,
}: {
  href: string;
  active?: boolean;
  icon: React.ElementType;
  children: React.ReactNode;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={`
        flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition sm:gap-3 sm:px-4 sm:text-base
        ${
          active
            ? "bg-muted font-medium text-foreground shadow-sm"
            : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
        }
      `}
    >
      <Icon className="size-4 shrink-0 sm:size-5" />
      <span className="leading-none">{children}</span>
    </Link>
  );
}
