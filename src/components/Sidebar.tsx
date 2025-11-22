import {
  CalendarDays,
  FolderKanban,
  GraduationCap,
  HardDrive,
  LayoutDashboard,
  LibraryBig,
  NotebookPen,
  PiggyBank,
  Sparkles,
  UserRound
} from "lucide-react";

import { Button } from "@/components/ui/button";

const sidebarItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Character", icon: Sparkles },
  { label: "Careers", icon: UserRound }
];

export function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-72 flex-none border-r border-slate-100 bg-slate-50/70 px-6 py-8 lg:block">
      <div className="mb-10 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-600 text-white font-semibold">
          m
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-slate-400">
            Maia
          </p>
          <p className="text-lg font-semibold text-slate-900">Learning</p>
        </div>
      </div>

      <nav className="space-y-1">
        {sidebarItems.map((item) => (
          <Button
            key={item.label}
            variant="ghost"
            className="w-full justify-start gap-3 rounded-xl px-4 py-3 text-base font-medium text-slate-600 hover:bg-white hover:text-slate-900"
          >
            <item.icon className="h-5 w-5 text-slate-400" />
            {item.label}
          </Button>
        ))}
      </nav>

      <div className="mt-16 rounded-2xl bg-white p-5 shadow-sm">
        <p className="text-sm font-semibold text-slate-900">Need help?</p>
        <p className="mt-1 text-sm text-slate-500">
          Access resources and support articles tailored to your journey.
        </p>
        <Button className="mt-4 w-full rounded-xl">Support Center</Button>
      </div>
    </aside>
  );
}

