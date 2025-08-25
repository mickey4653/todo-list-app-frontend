"use client";
import { useState, useEffect } from "react";
import { fetchTasks, Task } from "@/lib/api";
import { TaskCard } from "@/components/TaskCard";
import Image from "next/image";
import todo_icon from "../../public/icon/todo_icon.svg";
import plus_icon from "../../public/icon/button_plus.svg";
import clipboard_icon from "../../public/icon/clipboard.svg";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [completed, setCompleted] = useState(0);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const fetchedTasks = await fetchTasks();
        setTasks(fetchedTasks);
        setCompleted(fetchedTasks.filter((t) => t.completed).length);
      } catch (error) {
        console.error("Failed to load tasks:", error);
      }
    };
    loadTasks();
  }, []);

  return (
    <main className="min-h-screen bg-body-background text-white">
      <div className="mx-auto space-y-8">
        {/* Header */}
        <header className="text-center space-y-4 sm:space-y-6 bg-header-background py-6 sm:py-10">
          <div className="max-w-[1440px] h-[80px] sm:h-[100px] mx-auto px-4 sm:px-6 flex items-center justify-center space-y-4 sm:space-y-6 flex-col">
            <div className="flex items-center justify-center space-x-2 sm:space-x-3">
              <div className="w-5 h-5 sm:w-6 sm:h-6">
                <Image src={todo_icon} alt="Todo Icon" />
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-title1 bg-clip-text text-transparent">
                Todo <span className="bg-title2 bg-clip-text text-transparent">App</span>
              </h1>
            </div>
          </div>
        </header>
        {/* Create Task Button */}
        <div className="flex items-center bg-button-bluedark rounded-lg p-2 max-w-[90vw] sm:max-w-[600px] md:max-w-[736px] h-[44px] sm:h-[48px] md:h-[52px] mx-auto mt-[-40px] sm:mt-[-48px] md:mt-[-56px]">
          <button 
            onClick={() => router.push('/create')}
            className="flex items-center justify-center text-white font-bold-700 text-sm sm:text-base md:text-lg mx-auto py-2 space-x-2 hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span>Create Task</span> <Image src={plus_icon} alt="Plus Icon" className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
          </button>
        </div>
        {/* Task Summary */}
        <div className="flex justify-between items-center pb-4 border-b border-gray-700 max-w-[90vw] sm:max-w-[600px] md:max-w-[736px] mx-auto mt-[80px] sm:mt-[96px] md:mt-[104px]">
          <div className="flex items-center space-x-2">
            <span className="text-text1 font-bold text-sm sm:text-base md:text-base">Tasks</span>
            <span className="w-5 h-5 sm:w-5.5 sm:h-5.5 md:w-6 md:h-6 bg-gray-700 rounded-full flex items-center justify-center text-xs sm:text-sm md:text-sm text-gray-300">
              {tasks.length}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-text2 font-bold text-sm sm:text-base md:text-base">Completed</span>
            <span className="w-[36px] h-[16px] sm:w-[44px] sm:h-[18px] md:w-[50px] md:h-[20px] bg-gray-700 rounded-full flex items-center justify-center text-xs sm:text-sm md:text-sm text-gray-200">
              {completed} of {tasks.length}
            </span>
          </div>
        </div>

        {/* Tasks List or Empty State */}
        {tasks.length === 0 ? (
          <div className="text-center py-6 sm:py-8 space-y-2 max-w-[90vw] sm:max-w-[600px] md:max-w-[736px] mx-auto">
            <div className="w-20 h-20 sm:w-22 sm:h-22 md:w-24 md:h-24 mx-auto rounded-lg flex items-center justify-center">
              <Image src={clipboard_icon} alt="Clipboard Icon" className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12" />
            </div>
            <div className="space-y-2">
              <p className="text-gray-300 text-base sm:text-lg md:text-lg">
                You don&apos;t have any tasks registered yet.
              </p>
              <p className="text-gray-400 text-sm sm:text-base md:text-base">
                Create tasks and organize your to-do items.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3 max-w-[90vw] sm:max-w-[600px] md:max-w-[736px] mx-auto">
            {tasks.map((task) => (
              <TaskCard 
                key={task.id} 
                task={task} 
                onTaskUpdate={(updatedTask) => {
                  if (updatedTask.id === -1) {
                    // Task was deleted
                    setTasks(tasks.filter(t => t.id !== task.id));
                    setCompleted(tasks.filter(t => t.id !== task.id).filter(t => t.completed).length);
                  } else {
                    // Task was updated
                    setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
                    setCompleted(tasks.map(t => t.id === updatedTask.id ? updatedTask : t).filter(t => t.completed).length);
                  }
                }}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
