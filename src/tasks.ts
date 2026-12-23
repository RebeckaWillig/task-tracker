import type { Task, Priority, TaskStatus } from "./types.js";
import { saveTasks } from "./storage.js";
import { renderApp } from "./render.js";


const tasks: Task[] = [];


export function validateTask(trimmedTitle: string, estimatedMinutes: number): string | null {
  if (trimmedTitle === "") {
    return "Task title cannot be empty.";
  }

  if (!(Number.isFinite(estimatedMinutes) && estimatedMinutes > 0) && Number.isInteger(estimatedMinutes)) {
    return "Estimated time must be a positive whole number.";
  }

  return null;
}


export function addTask(title: string, priority: Priority, estimatedMinutes: number, description?: string): Task | undefined {
  const trimmedTitle = title.trim();
  const validationError = validateTask(trimmedTitle, estimatedMinutes);

  if (validationError !== null) {
    console.log(validationError);
    return undefined;
  }

  const task: Task = {
    id: crypto.randomUUID(),
    title: trimmedTitle,
    description: description?.trim() || undefined,
    priority,
    status: "todo",
    estimatedMinutes,
    spentMinutes: 0,
    createdAt: new Date().toISOString()
  };

  tasks.push(task);
  saveTasks(tasks);
  return task;
}


export function getTasks(): Task[] {
  return tasks;
}


export function getTaskById(id: string): Task | undefined {
  return tasks.find((task) => task.id === id);
}


export function updateTask(id: string, title: string, priority: Priority, estimatedMinutes: number, description?: string): void {
  const task = getTaskById(id);

  if (!task) {
    return;
  }

  const trimmedTitle = title.trim();
  const validationError = validateTask(trimmedTitle, estimatedMinutes);

  if (validationError !== null) {
    console.log(validationError);
    return;
  }

  task.title = trimmedTitle;
  task.description = description?.trim() || undefined;
  task.priority = priority;
  task.estimatedMinutes = estimatedMinutes;

  saveTasks(tasks);
}


export function updateTaskStatus(id: string, status: TaskStatus): void {
  const task = getTaskById(id);

  if (!task) {
    return;
  }

  task.status = status;

  saveTasks(tasks);
}


export function addSpentTime(id: string, minutes: number): void {
  const task = getTaskById(id);

  if (!task) {
    return;
  }

  if (!(Number.isFinite(minutes) && minutes > 0)) {
    return;
  }

  task.spentMinutes += minutes;

  saveTasks(tasks);
}


export function removeTask(id: string): void {
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return;
  }

  const removedTask = tasks[index];
  tasks.splice(index, 1);

  saveTasks(tasks);
}


export function searchTasks(query: string): Task[] {
  const searchQuery = query.toLowerCase();

  return tasks.filter(
    (task) => task.title.toLowerCase().includes(searchQuery)
  );
}


export function getTasksByStatus(status: TaskStatus): Task[] {
  return tasks.filter(
    (task) => task.status === status
  );
}


export function getCompletedTasks(): Task[] {
  return getTasksByStatus("completed")
}


function getPendingTasks(): Task[] {
  return tasks.filter(
    (task) => task.status !== "completed"
  );
}


function getTasksByPriority(priority: Priority): Task[] {
  return tasks.filter(
    (task) => task.priority === priority
  );
}


export function getSortedTasks(taskList: Task[] = tasks): Task[] {
  return taskList.toSorted(
    (a, b) => a.title.localeCompare(b.title)
  );
}


export function getTasksSortedByPriority(taskList: Task[] = tasks): Task[] {
  const priorityOrder: Priority[] = ["high", "medium", "low"];

  return taskList.toSorted(
    (a, b) => priorityOrder.indexOf(a.priority) - priorityOrder.indexOf(b.priority)
  );
}


export function getPriorityLabel(priority: Priority): string {
  switch (priority) {
    case "low":
      return "Low";
    case "medium":
      return "Medium";
    case "high":
      return "High";
    default:
      return "Unknown";
  }
}


export function getStatusLabel(status: TaskStatus): string {
  switch (status) {
    case "todo":
      return "To do";
    case "in-progress":
      return "In progress";
    case "completed":
      return "Completed";
    default:
      return "Unknown";
  }
}


export function getTaskCount(taskList: Task[] = tasks): number {
  return taskList.length;
}


function getBackup(): Task[] {
  return structuredClone(tasks);
}


export function initializeTasks(initialTasks: Task[]): void {
  tasks.length = 0;
  tasks.push(...initialTasks)
}


export function clearTasks(): void {
  getTasks().length = 0;
  saveTasks(tasks);
  renderApp();
}
