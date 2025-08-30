import { useState } from "react";
import { Button } from "../ui/button";

function getISODateOffset(offsetDays: number) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function RightSidebar({ open, mode, task, onClose, onMoveConfirm }: any) {
  const [moveDate, setMoveDate] = useState<string>(getISODateOffset(1));

  if (!open) return null;

  return (
    <div className="fixed top-0 right-0 h-full w-[360px] bg-white border-l z-40 shadow-xl">
      <div className="p-4 flex items-center justify-between border-b">
        <h4 className="font-semibold">
          {mode === "summary"
            ? "AI Summary"
            : mode === "moveto"
            ? "Move Task"
            : "Sidebar"}
        </h4>
        <Button variant="ghost" onClick={onClose}>
          Close
        </Button>
      </div>
      <div className="p-4 overflow-auto h-[calc(100%-64px)]">
        {mode === "summary" && (
          <div>
            <div className="mb-2 font-medium">Selected Task</div>
            <div className="mb-4">{task?.title}</div>
            <div className="mb-2 font-medium">AI Chat</div>
            <div className="p-3 bg-slate-50 rounded h-60">
              (Chatbox placeholder — wire to your AI API here)
            </div>
          </div>
        )}

        {mode === "moveto" && (
          <div>
            <div className="mb-2 font-medium">Move Task</div>
            <div className="mb-4">{task?.title}</div>
            <div className="mb-2 font-medium">Pick Date</div>
            <input
              type="date"
              value={moveDate}
              onChange={(e) => setMoveDate(e.target.value)}
              className="mb-4 p-2 border rounded w-full"
            />
            <div className="flex gap-2">
              <Button onClick={() => onMoveConfirm(task.id, moveDate)}>
                Confirm Move
              </Button>
              <Button variant="ghost" onClick={onClose}>
                Cancel
              </Button>
            </div>
          </div>
        )}

        {mode === "idle" && <div>Select an action from a task</div>}
      </div>
    </div>
  );
}

export default RightSidebar;