"use client";
import { Task, createTask, updateTask } from "@/lib/api";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

const COLORS = ["red", "blue", "green"] as const;
type Color = typeof COLORS[number];

export function TaskForm({ task }: { task?: Task }) {
  const [title, setTitle] = useState(task?.title ?? "");
  const [color, setColor] = useState<Color>((task?.color as Color) ?? "red");
  const [isPending, start] = useTransition();
  const router = useRouter();

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          if (task) {
            await updateTask(task.id, { title, color });
          } else {
            await createTask({ title, color });
          }
          router.push("/");
        });
      }}
    >
      <div className="space-y-2">
        <label className="block text-sm">Title</label>
        <input className="border rounded p-2 w-full" title="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      </div>

      <div className="space-y-2">
        <label className="block text-sm">Color</label>
        <select className="border rounded p-2 w-full" title="Color" value={color} onChange={(e) => setColor(e.target.value as Color)}>
          {COLORS.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="flex gap-2">
        <button type="submit" className="bg-black text-white px-4 py-2 rounded" disabled={isPending}>
          {task ? "Save Changes" : "Create Task"}
        </button>
        <button type="button" className="px-4 py-2 rounded border" onClick={() => history.back()} disabled={isPending}>
          Cancel
        </button>
      </div>
    </form>
  );
}