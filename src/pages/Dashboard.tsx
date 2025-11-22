import { useState } from "react";
import { MessageSquareText, NotebookPen } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DashboardCard } from "@/components/DashboardCard";
import { DateFilter } from "@/components/DateFilter";
import { SectionTitle } from "@/components/SectionTitle";
import { Sidebar } from "@/components/Sidebar";
import { TopNav } from "@/components/TopNav";

const dateOptions = [
  "All Upcoming",
  "This Week",
  "Next Week",
  "This Month",
  "Next Month"
];

export function Dashboard() {
  const [activeFilter, setActiveFilter] = useState(dateOptions[0]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100">
      <div className="flex flex-col lg:flex-row">
        <Sidebar />
        <div className="flex-1">
          <TopNav />

          <section className="space-y-8 px-6 py-10 md:px-10">
            <Tabs defaultValue="upcoming" className="space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <TabsList>
                  <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                  <TabsTrigger value="surveys">Surveys</TabsTrigger>
                  <TabsTrigger value="overdue">Overdue</TabsTrigger>
                  <TabsTrigger value="completed">Completed</TabsTrigger>
                </TabsList>
                <Button variant="outline" className="rounded-full border-dashed">
                  View Assignments
                </Button>
              </div>

              <TabsContent value="upcoming">
                <div className="space-y-8">
                  <Card className="flex flex-col gap-6 rounded-3xl border-0 bg-gradient-to-r from-[#0f1f49] via-[#152d6a] to-[#1f3d8f] p-6 text-white shadow-card lg:flex-row lg:items-center">
                    <div className="flex-1 space-y-3">
                      <p className="text-xs uppercase tracking-[0.5em] text-white/60">
                        MAIAZINE
                      </p>
                      <h2 className="text-2xl font-semibold">
                        Trying to figure out what to study and where?
                      </h2>
                      <p className="text-sm text-white/75">
                        Dive into curated stories, expert tips, and college insights
                        from our brand-new magazine experience made for students
                        like you.
                      </p>
                      <Button className="rounded-full bg-white text-slate-900 hover:bg-slate-100">
                        Open →
                      </Button>
                    </div>
                    <CardContent className="w-full max-w-sm flex-1 rounded-2xl bg-white/10 p-0 backdrop-blur">
                      <div className="h-full rounded-2xl bg-gradient-to-br from-white/70 via-white/20 to-transparent p-5">
                        <div className="flex flex-col justify-between rounded-2xl border border-white/30 bg-white/90 p-5 text-slate-900 shadow-lg">
                          <p className="text-xs font-semibold tracking-[0.4em] text-slate-400">
                            ISSUE 05
                          </p>
                          <p className="mt-2 text-lg font-semibold text-slate-900">
                            5 Reasons Gap Years Help You Grow
                          </p>
                          <div className="mt-6 h-32 rounded-2xl bg-[radial-gradient(circle_at_top,_#fbd687,_#f87bff)]" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <DateFilter
                    options={dateOptions}
                    active={activeFilter}
                    onChange={setActiveFilter}
                  />

                  <div className="space-y-6">
                    <SectionTitle title="Tue, 27 Oct 2026" />
                    <DashboardCard
                      icon={MessageSquareText}
                      badge="Survey"
                      title="Strengths and how do you use them?"
                      description="Reflect on your superpowers and tell us how you apply them inside and outside the classroom."
                      actionLabel="Start"
                      accent="bg-violet-100 text-violet-600"
                    />
                  </div>

                  <div className="space-y-6">
                    <SectionTitle title="No Due Date" />
                    <DashboardCard
                      icon={NotebookPen}
                      badge="Academic"
                      title="Create 3 S.M.A.R.T. goals for the year"
                      description="Personal/Social, Academic, Career — outline one measurable goal for each category to stay on track."
                      actionLabel="View"
                      accent="bg-sky-100 text-sky-600"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="surveys">
                <div className="rounded-3xl border border-dashed border-slate-200 p-10 text-center text-slate-500">
                  All set! New surveys will appear here.
                </div>
              </TabsContent>

              <TabsContent value="overdue">
                <div className="rounded-3xl border border-dashed border-slate-200 p-10 text-center text-slate-500">
                  Nothing overdue. Keep it going!
                </div>
              </TabsContent>

              <TabsContent value="completed">
                <div className="rounded-3xl border border-dashed border-slate-200 p-10 text-center text-slate-500">
                  Completed assignments will land here.
                </div>
              </TabsContent>
            </Tabs>
          </section>
        </div>
      </div>
    </div>
  );
}

