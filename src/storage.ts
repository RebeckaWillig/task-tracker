import type { Task, UserPreferences } from "./types.js";
import { getTasks } from "./tasks.js";
import { resetFilters } from "./render.js";


const STORAGE_KEY = "task-tracker-tasks";
const PREFERENCES_STORAGE_KEY = "task-tracker-preferences";
const LAST_SAVED_STORAGE_KEY = "task-tracker-last-saved";


export function saveTasks(tasks: Task[]): Boolean {
  try {
    const stringifiedTasks = JSON.stringify(tasks);
    localStorage.setItem(STORAGE_KEY, stringifiedTasks);
    saveLastSaved();
    loadLastSaved();
    return true;
  } catch (error) {
    console.log("Could not save tasks: ", error);
    return false;
  }
}


export function loadTasks(): Task[] {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    
    if (savedTasks === null) {
      return [];
    }

    const parsedTasks: unknown =  JSON.parse(savedTasks);

    if (!Array.isArray(parsedTasks)) {
      throw new Error("Stored tasks must be an array");
    }

    return parsedTasks;

  } catch (error) {
    console.log("Could not load tasks: ", error);
    return [];
  }
}


export function savePreferences(): void {
  const searchInput = document.querySelector<HTMLInputElement>("#task-search");
  const statusFilter = document.querySelector<HTMLSelectElement>("#status-filter");
  const priorityFilter = document.querySelector<HTMLSelectElement>("#priority-filter");
  const sortOrder = document.querySelector<HTMLSelectElement>("#sort-order");

  const search = searchInput?.value ?? "";
  const status = statusFilter?.value ?? "all";
  const priority = priorityFilter?.value ?? "all";
  const sort = sortOrder?.value ?? "default";
  
  const userPreferences: UserPreferences = {
    search,
    status,
    priority,
    sort
  };

  try {
    const stringifiedPreferences = JSON.stringify(userPreferences);
    localStorage.setItem(PREFERENCES_STORAGE_KEY, stringifiedPreferences);
    saveLastSaved();
    loadLastSaved();
  } catch (error) {
    console.log("Could not save preferences: ", error);
  }
}


export function loadPreferences(): void {
  try {
    const savedPreferences = localStorage.getItem(PREFERENCES_STORAGE_KEY);

    if (savedPreferences === null) {
      resetFilters();
      return;
    }

    const parsedPreferences: unknown = JSON.parse(savedPreferences);

    if (typeof parsedPreferences !== "object" || parsedPreferences === null || Array.isArray(parsedPreferences)) {
      throw new Error("Invalid stored preferences");
    }

    // Update elements based on saved preferences
    const userPreferences = parsedPreferences as UserPreferences;

    const searchInput = document.querySelector<HTMLInputElement>("#task-search");
    const statusFilter = document.querySelector<HTMLSelectElement>("#status-filter");
    const priorityFilter = document.querySelector<HTMLSelectElement>("#priority-filter");
    const sortOrder = document.querySelector<HTMLSelectElement>("#sort-order");

    if (searchInput && statusFilter && priorityFilter && sortOrder) {
      searchInput.value = userPreferences.search ?? "";
      statusFilter.value = userPreferences.status ?? "all";
      priorityFilter.value = userPreferences.priority ?? "all";
      sortOrder.value = userPreferences.sort ?? "default";
    }

  } catch (error) {
    console.log("Could not load preferences: ", error);
    resetFilters();
    return;
  }
}


function saveLastSaved(): void {
  const lastSaved = new Date().toISOString();
  const formattedLastSaved = new Date(lastSaved).toLocaleString("sv-SE");

  try {
    localStorage.setItem(LAST_SAVED_STORAGE_KEY, formattedLastSaved);
  } catch (error) {
    console.log("Could not save last saved: ", error);
  }
}


export function loadLastSaved(): void {
  let lastSavedElement = document.querySelector("#last-saved");

  if (!lastSavedElement) {
    // Element does not exist, create it
    lastSavedElement = document.createElement("p");
    lastSavedElement.id = "last-saved";

    const mainContent = document.querySelector("#main-content");
    mainContent?.append(lastSavedElement);
  }

  try {
    const lastSaved = localStorage.getItem(LAST_SAVED_STORAGE_KEY);

    if (lastSaved === null || typeof lastSaved !== "string") {
      lastSavedElement.textContent = "No previous save date found";
      return;
    }

    lastSavedElement.textContent = `Last saved: ${lastSaved}`;

  } catch (error) {
    console.log("Could not load last saved: ", error);
    return;
  }
}
