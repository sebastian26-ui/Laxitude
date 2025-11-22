import { type LucideIcon } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type DashboardCardProps = {
  icon: LucideIcon;
  badge: string;
  title: string;
  description: string;
  actionLabel: string;
  accent?: string;
};

export function DashboardCard({
  icon: Icon,
  badge,
  title,
  description,
  actionLabel,
  accent = "bg-violet-100 text-violet-600"
}: DashboardCardProps) {
  return (
    <Card className="rounded-2xl border-0 shadow-md">
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <div className="flex items-center gap-4">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl ${accent}`}
          >
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
              {badge}
            </p>
            <CardTitle className="mt-1 text-xl text-slate-900">
              {title}
            </CardTitle>
          </div>
        </div>
        <Button variant="outline" className="rounded-full px-5">
          {actionLabel}
        </Button>
      </CardHeader>
      <CardContent className="pt-3 text-sm text-slate-500">
        <CardDescription className="text-base text-slate-600">
          {description}
        </CardDescription>
      </CardContent>
    </Card>
  );
}

