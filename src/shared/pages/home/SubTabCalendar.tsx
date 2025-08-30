import React, { useMemo, useState } from "react";
import {
  CalendarBody,
  CalendarDate,
  CalendarDatePagination,
  CalendarDatePicker,
  CalendarHeader,
  CalendarItem,
  CalendarMonthPicker,
  CalendarProvider,
  CalendarYearPicker,
} from "@/shared/components/ui/shadcn-io/calendar";
import { Dialog, DialogContent, DialogHeader } from "@/shared/components/ui/dialog";
import { BoardColumn } from "@/shared/components/common";
import { Button } from "@/shared/components/ui/button";
import { faker } from "@faker-js/faker";

const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);
const statuses = [
  { id: faker.string.uuid(), name: "Planned", color: "#6B7280" },
  { id: faker.string.uuid(), name: "In Progress", color: "#0c65f4ff" },
  { id: faker.string.uuid(), name: "Done", color: "#10B981" },
];
const exampleFeatures = Array.from({ length: 20 })
  .fill(null)
  .map(() => ({
    id: faker.string.uuid(),
    name: capitalize(faker.company.buzzPhrase()),
    startAt: faker.date.past({ years: 0.5, refDate: new Date() }),
    endAt: faker.date.future({ years: 0.5, refDate: new Date() }),
    status: faker.helpers.arrayElement(statuses),
    type: faker.helpers.arrayElement(["urgent", "recording", "airclip"]),
  }));

const earliestYear =
  exampleFeatures
    .map((feature) => feature.startAt.getFullYear())
    .sort()
    .at(0) ?? new Date().getFullYear();
const latestYear =
  exampleFeatures
    .map((feature) => feature.endAt.getFullYear())
    .sort()
    .at(-1) ?? new Date().getFullYear();

function groupTasksByDate(features: typeof exampleFeatures) {
  return features.reduce<Record<string, typeof exampleFeatures>>((acc, t) => {
    const date = t.startAt.toISOString().slice(0, 10);
    (acc[date] ??= []).push(t);
    return acc;
  }, {});
}

function SubTabDemoCalendarPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const tasksByDate = useMemo(() => groupTasksByDate(exampleFeatures), []);

  // Click handler for calendar date
  const handleDateClick = (isoDate: string) => {
    setSelectedDate(isoDate);
    setModalOpen(true);
  };

  return (
    <CalendarProvider>
      <CalendarDate>
        <CalendarDatePicker>
          <CalendarMonthPicker />
          <CalendarYearPicker end={latestYear} start={earliestYear} />
        </CalendarDatePicker>
        <CalendarDatePagination />
      </CalendarDate>
      <CalendarHeader />
      <CalendarBody features={exampleFeatures}>
        {({ feature }) => {
          const dateStr = feature.startAt.toISOString().slice(0, 10);
          return (
            <div
              onClick={() => handleDateClick(dateStr)}
              className="cursor-pointer hover:bg-slate-50 rounded px-1"
              style={{ display: "inline-block" }}
              title={`View tasks for ${dateStr}`}
            >
              <CalendarItem feature={feature} key={feature.id} />
            </div>
          );
        }}
      </CalendarBody>

      {/* Modal for BoardColumn */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="w-11/12 max-w-4xl h-[70vh] p-0 bg-white rounded shadow-lg overflow-hidden">
          <DialogHeader>
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="font-semibold">Tasks on {selectedDate}</h3>
              <Button variant="ghost" onClick={() => setModalOpen(false)}>
                Close
              </Button>
            </div>
          </DialogHeader>
          <div className="p-4 h-full overflow-auto">
            <div className="flex gap-4 h-full">
              <BoardColumn
                title="Urgent Tasks"
                tasks={(tasksByDate[selectedDate ?? ""] || []).filter(
                  (t) => t.type === "urgent"
                )}
                onMarkAs={() => {}}
                onGetSummary={() => {}}
                onMoveTo={() => {}}
              />
              <BoardColumn
                title="Recording Tasks"
                tasks={(tasksByDate[selectedDate ?? ""] || []).filter(
                  (t) => t.type === "recording"
                )}
                onMarkAs={() => {}}
                onGetSummary={() => {}}
                onMoveTo={() => {}}
              />
              <BoardColumn
                title="Air-clip Tasks"
                tasks={(tasksByDate[selectedDate ?? ""] || []).filter(
                  (t) => t.type === "airclip"
                )}
                onMarkAs={() => {}}
                onGetSummary={() => {}}
                onMoveTo={() => {}}
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </CalendarProvider>
  );
}

export default SubTabDemoCalendarPage;
