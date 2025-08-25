// frontend/src/components/TaskCard.tsx
"use client";
import { Task, updateTask, deleteTask } from "@/lib/api";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import check_icon from "../../public/icon/check.svg";
import trash_icon from "../../public/icon/trash.svg";

export function TaskCard({ task, onTaskUpdate }: { task: Task; onTaskUpdate: (updatedTask: Task) => void }) {
  const [isPending, start] = useTransition();
  const router = useRouter();
  
  const colorClasses = {
    red: "border-gray-400 bg-dark-gray-900",
    blue: "border-gray-400 bg-dark-gray-900", 
    green: "border-gray-400 bg-dark-gray-900"
  };

  return (
    <div className={`border border-gray-500 rounded-lg p-3 sm:p-4 ${colorClasses[task.color as keyof typeof colorClasses]} hover:bg-gray-500/50 transition-colors max-w-[90vw] sm:max-w-[736px] h-[64px] sm:h-[72px] mx-auto`}>
      <div className="flex items-center space-x-3 sm:space-x-4">
        {/* Left: Checkbox */}
        <button
          onClick={() =>
            start(async () => {
              try {
                const updatedTask = await updateTask(task.id, { completed: !task.completed });
                onTaskUpdate(updatedTask);
              } catch (error) {
                console.error("Failed to update task:", error);
              }
            })
          }
          disabled={isPending}
          className="w-5 h-5 flex items-center justify-center flex-shrink-0"
        >
          {task.completed ? (
            <div className="w-5 h-5 rounded flex items-center justify-center">
              <Image src={check_icon} alt="Check" className="w-[24px] h-[24px]" />
            </div>
          ) : (
            <div className="w-5 h-5 border-2 border-blue-400 rounded-full"></div>
          )}
        </button>

        {/* Center: Task text */}
        <button
          className="flex-1 text-left"
          onClick={() => window.location.assign(`/edit/${task.id}`)}
          disabled={isPending}
        >
          <div className={`font-medium text-white text-sm sm:text-base ${task.completed ? "line-through opacity-60" : ""}`}>
            {task.title}
          </div>
          {/* <div className="text-xs text-gray-400 mt-1">#{task.color}</div> */}
        </button>

        {/* Right: Delete button */}
        <button
          aria-label={`Delete task "${task.title}"`}
          className="text-red-400 hover:text-red-300 transition-colors flex-shrink-0"
          onClick={() =>
            start(async () => {
              if (!confirm("Delete this task?")) return;
              try {
                await deleteTask(task.id);
                onTaskUpdate({ ...task, id: -1 }); // Signal deletion
              } catch (error) {
                console.error("Failed to delete task:", error);
              }
            })
          }
          disabled={isPending}
        >
          <Image src={trash_icon} alt="Trash Icon" className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}