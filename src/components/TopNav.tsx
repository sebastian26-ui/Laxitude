import { Bell, CalendarDays, ChevronDown } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function TopNav() {
  return (
    <header className="flex flex-col gap-5 border-b border-slate-100 bg-white/60 px-6 py-5 backdrop-blur-md md:flex-row md:items-center md:justify-between md:px-10">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
          Dashboard
        </p>
        <h1 className="text-2xl font-semibold text-slate-900">
          Welcome back, Joao
        </h1>
      </div>
      <div className="flex flex-1 items-center justify-end gap-4">
        <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 lg:flex">
          <span>Academic Year</span>
          <ChevronDown className="h-4 w-4" />
        </div>
        <Button variant="outline" size="icon">
          <CalendarDays className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon">
          <Bell className="h-4 w-4" />
        </Button>
        <Button variant="secondary" className="rounded-full px-5">
          Scores
        </Button>
        <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-3 py-1">
          <div>
            <p className="text-sm font-semibold text-slate-900">
              Joao Felipe Oliveira Ferrari
            </p>
            <p className="text-xs text-slate-500">ID: 1804016 (Grade 10)</p>
          </div>
          <Avatar>
            <AvatarImage src="https://avatars.githubusercontent.com/u/1" alt="@joao" />
            <AvatarFallback>JF</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}

