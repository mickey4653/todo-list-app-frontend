export type Task = {
    id: number;
    title: string;
    color: "red" | "orange" | "yellow" | "green" | "blue" | "purple" | "pink" | "brown";
    completed: boolean;
    createdAt: string;
    updatedAt: string;
  };
  
  const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
  
  export async function fetchTasks(): Promise<Task[]> {
    const res = await fetch(`${API_URL}/tasks`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch tasks");
    return res.json();
  }
  export async function createTask(data: Pick<Task, "title" | "color">) {
    const res = await fetch(`${API_URL}/tasks`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    if (!res.ok) throw new Error("Failed to create");
    return res.json();
  }
  export async function updateTask(id: number, data: Partial<Pick<Task, "title" | "color" | "completed">>) {
    const res = await fetch(`${API_URL}/tasks/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    if (!res.ok) throw new Error("Failed to update");
    return res.json();
  }
  export async function deleteTask(id: number) {
    const res = await fetch(`${API_URL}/tasks/${id}`, { method: "DELETE" });
    if (!res.ok && res.status !== 204) throw new Error("Failed to delete");
  }