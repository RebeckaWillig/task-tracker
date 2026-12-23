import type { Task } from "./types.js";
import { displayFeedback } from "./render.js";


export async function fetchExampleTasks(): Promise<Task[]> {
  try {
    const response = await fetch("./data/example-tasks.json");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const tasks = await response.json();
    return tasks;

  } catch (error) {
    console.log("Could not retrieve tasks", error);
    displayFeedback("Could not retrieve example tasks")
    return [];
  }
}