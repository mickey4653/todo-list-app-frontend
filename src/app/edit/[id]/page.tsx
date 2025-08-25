"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { fetchTasks, updateTask } from "@/lib/api";
import Image from "next/image";
import todo_icon from "../../../../public/icon/todo_icon.svg";
import back_icon from "../../../../public/icon/arrow-left.svg";
import check_bold_icon from "../../../../public/icon/check-bold.svg";

export default function EditTaskPage() {
  const router = useRouter();
  const params = useParams();
  const taskId = Number(params.id);
  
  const [title, setTitle] = useState("");
  const [color, setColor] = useState<"red" | "orange" | "yellow" | "green" | "blue" | "purple" | "pink" | "brown">("red");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const colors = [
    { name: "red", hex: "#EF4444" },
    { name: "orange", hex: "#F97316" },
    { name: "yellow", hex: "#EAB308" },
    { name: "green", hex: "#22C55E" },
    { name: "blue", hex: "#3B82F6" },
    { name: "purple", hex: "#A855F7" },
    { name: "pink", hex: "#EC4899" },
    { name: "brown", hex: "#A16207" }
  ];

  useEffect(() => {
    const loadTask = async () => {
      try {
        const tasks = await fetchTasks();
        const task = tasks.find(t => t.id === taskId);
        
        if (!task) {
          setError("Task not found");
          return;
        }
        
        setTitle(task.title);
        setColor(task.color);
      } catch (error) {
        setError("Failed to load task");
      } finally {
        setIsLoading(false);
      }
    };

    if (taskId) {
      loadTask();
    }
  }, [taskId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      await updateTask(taskId, { title: title.trim(), color });
      router.push("/");
    } catch (error) {
      console.error("Failed to update task:", error);
    }
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-body-background text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p>Loading task...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-4">{error}</p>
          <button
            onClick={() => router.push("/")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            Go Home
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-body-background text-white">
      {/* Header - 1440px wide, 200px height */}
      <header className="w-full h-[200px] bg-header-background flex items-center justify-center">
        <div className="max-w-[1440px] mx-auto px-6 flex items-center justify-center">
          <div className="flex items-center justify-center space-x-3">
            <Image src={todo_icon} alt="Todo Icon" />
            <h1 className="text-4xl font-bold bg-title1 bg-clip-text text-transparent">
                Todo <span className="bg-title2 bg-clip-text text-transparent">App</span>
              </h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[736px] mx-auto px-6 mt-16 relative z-10">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="text-white text-2xl mb-8 hover:text-gray-300 transition-colors"
          aria-label="Go back"
        >
          <Image src={back_icon} alt="Back Icon" />
        </button>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-transparent p-8 rounded-lg space-y-6">
          {/* Title Input */}
          <div>
            <label htmlFor="title" className="block text-text1 text-sm font-medium mb-2">
              Title
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex. Brush you teeth"
              className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Color Selection */}
          <div>
            <label className="block text-text1 text-sm font-medium mb-3">
              Color
            </label>
            <div className="flex space-x-3">
              {colors.map((colorOption) => (
                <button
                  key={colorOption.name}
                  type="button"
                  onClick={() => setColor(colorOption.name as "red" | "orange" | "yellow" | "green" | "blue" | "purple" | "pink" | "brown")}
                  className={`w-8 h-8 rounded-full border-2 transition-all ${
                    color === colorOption.name 
                      ? "border-white scale-110" 
                      : "border-transparent hover:scale-105"
                  }`}
                  style={{ backgroundColor: colorOption.hex }}
                  aria-label={`Select ${colorOption.name} color`}
                />
              ))}
            </div>
          </div>

          {/* Save Button */}
          <button
            type="submit"
            className="w-full bg-button-bluedark hover:bg-cyan-800 text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center space-x-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!title.trim()}
          >
            <span>Save</span>
            <span className="text-lg"><Image src={check_bold_icon} alt="Check Bold Icon" /></span>
          </button>
        </form>
      </div>
    </main>
  );
}
