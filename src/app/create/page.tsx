"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createTask } from "@/lib/api";
import Image from "next/image";
import todo_icon from "../../../public/icon/todo_icon.svg";
import back_icon from "../../../public/icon/arrow-left.svg";
import plus_icon from "../../../public/icon/button_plus.svg";

export default function CreateTaskPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [color, setColor] = useState<"red" | "orange" | "yellow" | "green" | "blue" | "purple" | "pink" | "brown">("red");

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      await createTask({ title: title.trim(), color });
      router.push("/");
    } catch (error) {
      console.error("Failed to create task:", error);
    }
  };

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
            <span>Add Task</span>
            <span className="text-lg"><Image src={plus_icon} alt="Plus Icon" /></span>
          </button>
        </form>
      </div>
    </main>
  );
}
