import React, { useMemo, useState } from "react";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContents,
  TabsContent,
} from "@/shared/components/ui/shadcn-io/tabs";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
} from "@/shared/components/ui/dialog";
import {
  CalendarProvider,
  CalendarBody,
  CalendarDate,
  CalendarDatePicker,
  CalendarMonthPicker,
  CalendarYearPicker,
  CalendarHeader,
    CalendarItem,
  type Status
} from "@/shared/components/ui/shadcn-io/calendar";

import { BoardColumn, RightSidebar } from "@/shared/components/common";

// ------------------------ Types ------------------------
type TaskType = "urgent" | "recording" | "airclip";
interface Task {
  id: string;
  title: string;
  type: TaskType;
  date: string; // ISO date yyyy-mm-dd
  status?: "todo" | "completed" | "cancelled";
}

// ------------------------ Mock Data & Helpers ------------------------
const fakeTasks: Task[] = [
  {
    id: "t1",
    title: "Overdue: Fix login",
    type: "urgent",
        date: getISODateOffset(-1)
  },
  {
    id: "t2",
    title: "Record meeting #12",
    type: "recording",
    date: getISODateOffset(0),
  },
  {
    id: "t3",
    title: "Air clip upload",
    type: "airclip",
    date: getISODateOffset(5),
  },
  {
    id: "t4",
    title: "Record: Interview",
    type: "recording",
    date: getISODateOffset(20),
  },
];

function getISODateOffset(offsetDays: number) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function groupTasksByDate(tasks: Task[]) {
  return tasks.reduce<Record<string, Task[]>>((acc, t) => {
    (acc[t.date] ??= []).push(t);
    return acc;
  }, {});
}

function HomeCalendar() {
  const [tab, setTab] = useState("tab2");
  const [tasks, setTasks] = useState<Task[]>(fakeTasks);

  // modal state when clicking calendar date
  const [boardOpen, setBoardOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  // sidebar-right overlay state and mode
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarMode, setSidebarMode] = useState<"idle" | "summary" | "moveto">(
    "idle"
  );
  const [sidebarTask, setSidebarTask] = useState<Task | null>(null);

  const tasksByDate = useMemo(() => groupTasksByDate(tasks), [tasks]);

  // click handler from calendar (middle calendar)
  const handleDateClick = (isoDate: string) => {
    setSelectedDate(isoDate);
    setBoardOpen(true);
    // close the right sidebar unless explicitly opened by user
    setSidebarOpen(false);
    setSidebarMode("idle");
    setSidebarTask(null);
  };

  const openSidebarForSummary = (task: Task) => {
    setSidebarTask(task);
    setSidebarMode("summary");
    setSidebarOpen(true);
  };

  const openSidebarForMoveTo = (task: Task) => {
    setSidebarTask(task);
    setSidebarMode("moveto");
    setSidebarOpen(true);
  };

  const handleMarkAs = (taskId: string, status: Task["status"]) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status } : t))
    );
  };

  const handleMoveTask = (taskId: string, newDate: string) => {
    // verify rule: check how many tasks in newDate for that type (example rule)
    const count = tasks.filter((t) => t.date === newDate).length;
    if (count >= 10) {
      alert("Day task limit exceeded");
      return;
    }
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, date: newDate } : t))
    );
    setSidebarOpen(false);
    setBoardOpen(false);
  };

  return (
    <div className="h-screen flex flex-col">
      <div className="p-4">
        <Tabs value={tab} onValueChange={setTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="tab1">Home Tab</TabsTrigger>
            <TabsTrigger value="tab2">Tab 2</TabsTrigger>
            <TabsTrigger value="tab3">Tab 3</TabsTrigger>
          </TabsList>
          <TabsContents className="mt-2">
            <TabsContent value="tab1" className="p-4">
              <div>Today tasks placeholder</div>
            </TabsContent>
            <TabsContent value="tab2" className="p-4">
              <CalendarProvider>
                <CalendarDate>
                  <CalendarDatePicker>
                    <CalendarMonthPicker />
                    <CalendarYearPicker start={2020} end={2030} />
                  </CalendarDatePicker>
                </CalendarDate>
                <CalendarHeader />
                <CalendarBody
                  features={tasks.map((t) => ({
                    id: t.id,
                    name: t.title,
                    startAt: new Date(t.date),
                    endAt: new Date(t.date),
                  }))}
                >
                  {({ feature }) => (
                    <div
                      onClick={() =>
                        handleDateClick(
                          feature.startAt.toISOString().slice(0, 10)
                        )
                      }
                      className="cursor-pointer hover:bg-slate-50 rounded px-1"
                      style={{ display: "inline-block" }}
                    >
                      <CalendarItem feature={feature} key={feature.id} />
                    </div>
                  )}
                </CalendarBody>
              </CalendarProvider>
            </TabsContent>
            <TabsContent value="tab3" className="p-4">
              <div>Air clip tasks placeholder</div>
            </TabsContent>
          </TabsContents>
        </Tabs>
      </div>

      {/* BOARD MODAL */}
      <Dialog open={boardOpen} onOpenChange={setBoardOpen}>
        {/* Backdrop + blur is added via DialogContent wrapper and small Tailwind helper */}
        <DialogContent className="w-11/12 max-w-6xl h-[75vh] p-0 bg-white rounded shadow-lg overflow-hidden">
          <DialogHeader>
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="font-semibold">Tasks on {selectedDate}</h3>
              <div className="flex items-center gap-2">
                <Button variant="ghost" onClick={() => setBoardOpen(false)}>
                  Close
                </Button>
              </div>
            </div>
          </DialogHeader>

          <div className="p-4 h-full overflow-auto">
            {/* Horizontal Kanban lists */}
            <div className="flex gap-4 h-full">
              <BoardColumn
                title="Urgent Tasks"
                tasks={(tasksByDate[selectedDate ?? ""] || []).filter(
                  (t) => t.type === "urgent"
                )}
                onMarkAs={handleMarkAs}
                onGetSummary={openSidebarForSummary}
                onMoveTo={openSidebarForMoveTo}
              />

              <BoardColumn
                title="Recording Tasks"
                tasks={(tasksByDate[selectedDate ?? ""] || []).filter(
                  (t) => t.type === "recording"
                )}
                onMarkAs={handleMarkAs}
                onGetSummary={openSidebarForSummary}
                onMoveTo={openSidebarForMoveTo}
              />

              <BoardColumn
                title="Air-clip Tasks"
                tasks={(tasksByDate[selectedDate ?? ""] || []).filter(
                  (t) => t.type === "airclip"
                )}
                onMarkAs={handleMarkAs}
                onGetSummary={openSidebarForSummary}
                onMoveTo={openSidebarForMoveTo}
              />
            </div>
          </div>
        </DialogContent>

        {/* background blur when open - this uses a global class so ensure tailwind allows backdrop-blur */}
        <style>{`body { ${
          boardOpen ? "overflow: hidden" : ""
        } } .shadcn-dialog-backdrop { backdrop-filter: blur(4px); }`}</style>
      </Dialog>

      {/* SIDEBAR RIGHT (overlay) */}
      <RightSidebar
        open={sidebarOpen}
        mode={sidebarMode}
        task={sidebarTask}
        onClose={() => setSidebarOpen(false)}
        onMoveConfirm={handleMoveTask}
      />
    </div>
  );
}

export default HomeCalendar;
