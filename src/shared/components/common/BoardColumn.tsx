import {
  Menubar,
  MenubarItem,
  MenubarTrigger,
  MenubarContent,
} from "@/shared/components/ui/menubar";
import { Button } from "../ui/button";
import { Badge } from "lucide-react";

type TaskType = "urgent" | "recording" | "airclip";
interface Task {
  id: string;
  title: string;
  type: TaskType;
  date: string; // ISO date yyyy-mm-dd
  status?: "todo" | "completed" | "cancelled";
}

// eslint-disable-next-line react-refresh/only-export-components
function BoardColumn({ title, tasks, onMarkAs, onGetSummary, onMoveTo }: any) {
  return (
    <div className="min-w-[320px] bg-slate-50 rounded border p-3 flex-shrink-0">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-medium">{title}</h4>
        <Badge>{tasks.length}</Badge>
      </div>
      <div className="space-y-2">
        {tasks.map((t: Task) => (
          <div
            key={t.id}
            className="relative bg-white p-3 rounded shadow-sm hover:shadow-md"
            draggable
            onDragStart={(e) => e.dataTransfer.setData("text/plain", t.id)}
          >
            <div className="flex items-start justify-between">
              <div className="text-sm">{t.title}</div>
              <div>
                <Menubar>
                  <MenubarTrigger>
                    <Button variant="ghost">•••</Button>
                  </MenubarTrigger>
                  <MenubarContent>
                    <MenubarItem onClick={() => onMarkAs(t.id, "completed")}>
                      Mark Completed
                    </MenubarItem>
                    <MenubarItem onClick={() => onMarkAs(t.id, "cancelled")}>
                      Mark Cancelled
                    </MenubarItem>
                    <MenubarItem onClick={() => onMarkAs(t.id, undefined)}>
                      Reset
                    </MenubarItem>
                    <MenubarItem onClick={() => onGetSummary(t)}>
                      Get Summary
                    </MenubarItem>
                    <MenubarItem onClick={() => onMoveTo(t)}>Move to...</MenubarItem>
                    <MenubarItem
                      onClick={() => alert("Remove API call placeholder")}
                    >
                      Remove
                    </MenubarItem>
                  </MenubarContent>
                </Menubar>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BoardColumn;