// ========================================
// Types
// ========================================

type Priority = "low" | "medium" | "high";


type TaskStatus = "todo" | "in-progress" | "completed";


interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  status: TaskStatus;
  estimatedMinutes: number;
  spentMinutes: number;
  createdAt: string;
}


interface UserPreferences {
  search: string;
  status: string;
  priority: string;
  sort: string;
}



// ========================================
// Data
// ========================================

const tasks: Task[] = [];


let editingTaskId: string | null = null;


const STORAGE_KEY = "task-tracker-tasks";
const PREFERENCES_STORAGE_KEY = "task-tracker-preferences";
const LAST_SAVED_STORAGE_KEY = "task-tracker-last-saved";



// ========================================
// Application logic
// ========================================

// Storage
function saveTasks(): void {
  try {
    const stringifiedTasks = JSON.stringify(tasks);
    localStorage.setItem(STORAGE_KEY, stringifiedTasks);
    saveLastSaved();
    loadLastSaved();
  } catch (error) {
    console.log("Could not save tasks: ", error);
  }
}


function loadTasks(): Task[] {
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


function savePreferences(): void {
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


function loadPreferences(): void {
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


function loadLastSaved(): void {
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


// Tasks
function validateTask(trimmedTitle: string, estimatedMinutes: number): string | null {
  if (trimmedTitle === "") {
    return "Task title cannot be empty.";
  }

  if (!(Number.isFinite(estimatedMinutes) && estimatedMinutes > 0) && Number.isInteger(estimatedMinutes)) {
    return "Estimated time must be a positive whole number.";
  }

  return null;
}


function addTask(title: string, priority: Priority, estimatedMinutes: number, description?: string): Task | undefined {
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
  saveTasks();
  return task;
}


function getTasks(): Task[] {
  return tasks;
}


function getTaskById(id: string): Task | undefined {
  return tasks.find((task) => task.id === id);
}


function updateTask(id: string, title: string, priority: Priority, estimatedMinutes: number, description?: string): void {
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

  saveTasks();
}


function updateTaskStatus(id: string, status: TaskStatus): void {
  const task = getTaskById(id);

  if (!task) {
    return;
  }

  task.status = status;

  saveTasks();
}


function addSpentTime(id: string, minutes: number): void {
  const task = getTaskById(id);

  if (!task) {
    return;
  }

  if (!(Number.isFinite(minutes) && minutes > 0)) {
    return;
  }

  task.spentMinutes += minutes;

  saveTasks();
}


function removeTask(id: string): void {
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return;
  }

  const removedTask = tasks[index];
  tasks.splice(index, 1);

  saveTasks();
}


function clearTasks(): void {
  tasks.length = 0;
  saveTasks();
  renderApp();
}


function searchTasks(query: string): Task[] {
  const searchQuery = query.toLowerCase();

  return tasks.filter(
    (task) => task.title.toLowerCase().includes(searchQuery)
  );
}


function getTasksByStatus(status: TaskStatus): Task[] {
  return tasks.filter(
    (task) => task.status === status
  );
}


function getCompletedTasks(): Task[] {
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


function getSortedTasks(taskList: Task[] = tasks): Task[] {
  return taskList.toSorted(
    (a, b) => a.title.localeCompare(b.title)
  );
}


function getTasksSortedByPriority(taskList: Task[] = tasks): Task[] {
  const priorityOrder: Priority[] = ["high", "medium", "low"];

  return taskList.toSorted(
    (a, b) => priorityOrder.indexOf(a.priority) - priorityOrder.indexOf(b.priority)
  );
}


function getPriorityLabel(priority: Priority): string {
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


function getStatusLabel(status: TaskStatus): string {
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


function getTaskCount(taskList: Task[] = tasks): number {
  return taskList.length;
}


function getBackup(): Task[] {
  return structuredClone(tasks);
}


function createTaskCard(task: Task): HTMLLIElement {
  const taskCard = document.createElement("li");
  taskCard.classList.add("task-card");
  taskCard.dataset.taskId = task.id;

  // Header
  const header = document.createElement("div");
  header.classList.add("task-header");

  const content = document.createElement("div");

  const title = document.createElement("h3");
  title.textContent = task.title;

  const description = document.createElement("p");
  description.classList.add("task-description");
  description.textContent = task.description ?? "No description provided";

  content.append(title, description);
  header.append(content);
  taskCard.append(header);

  // Meta
  const meta = document.createElement("div");
  meta.classList.add("task-meta");
  
  const priority = document.createElement("span");
  priority.classList.add("badge", `priority-${task.priority}`);
  priority.textContent = `${getPriorityLabel(task.priority)} priority`;

  const status = document.createElement("span");
  status.classList.add("badge", `status-${task.status}`);
  status.textContent = getStatusLabel(task.status);

  meta.append(priority, status);
  taskCard.append(meta);

  // Time
  const time = document.createElement("div");
  time.classList.add("task-time");

  const estimatedMinutes = document.createElement("span");
  estimatedMinutes.textContent = `Estimated: ${task.estimatedMinutes} min`;

  const spentMinutes = document.createElement("span");
  spentMinutes.textContent = `Spent: ${task.spentMinutes} min`;

  let remainingMinutes = task.estimatedMinutes - task.spentMinutes;
  let exceededMinutes = 0;

  if (remainingMinutes < 0) {
    exceededMinutes = -remainingMinutes
    remainingMinutes = 0;
  }
  
  const remainingMinutesElement = document.createElement("span");
  remainingMinutesElement.textContent = `Remaining: ${remainingMinutes} min`;

  time.append(estimatedMinutes, spentMinutes, remainingMinutesElement)
  
  if (exceededMinutes > 0) {
    const exceededMinutesElement = document.createElement("span");
    exceededMinutesElement.classList.add("time-exceeded");
    exceededMinutesElement.textContent = `Exceeded: ${exceededMinutes} min`;

    time.append(exceededMinutesElement);
  }

  taskCard.append(time);

  // Date
  const date = document.createElement("p");
  date.classList.add("task-date");
  date.textContent = `Created: ${new Date(task.createdAt).toLocaleDateString("sv-SE")}`;

  taskCard.append(date);

  // Actions
  const actions = document.createElement("div");
  actions.classList.add("task-actions");

  // -status select-
  const statusSelect = document.createElement("select");
  statusSelect.setAttribute("aria-label", `Change status for ${task.title}`);

  const statuses: TaskStatus[] = ["todo", "in-progress", "completed"];
  statuses.forEach((status) => {
    const option = document.createElement("option");
    option.value = status;
    option.textContent = getStatusLabel(status);
    statusSelect.append(option);
  });

  statusSelect.value = task.status;
  statusSelect.addEventListener("change", () => {
    const newStatus = statusSelect.value;
    if (newStatus === "todo" || newStatus === "in-progress" ||newStatus === "completed") {
      updateTaskStatus(task.id, newStatus);
      renderApp();
    }
  });

  // -add time button-
  const addTimeButton = document.createElement("button");
  addTimeButton.type = "button";
  addTimeButton.textContent = "+15 min";
  addTimeButton.classList.add("button");
  addTimeButton.setAttribute("aria-label", `Add 15 minutes to ${task.title}`);
  addTimeButton.addEventListener("click", () => {
    addSpentTime(task.id, 15);
    renderApp();
  });

  // -edit button-
  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.textContent = "Edit";
  editButton.classList.add("button");
  editButton.setAttribute("aria-label", `Edit ${task.title}`);
  editButton.addEventListener("click", () => {
    openTaskForm(task);
  });

  // -delete button-
  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Delete";
  deleteButton.classList.add("button", "button-danger");
  deleteButton.addEventListener("click", () => {
    if (confirm(`Are you sure you want to delete "${task.title}"?`)) {
      removeTask(task.id);
      renderApp();
    }
  });

  actions.append(statusSelect, addTimeButton, editButton, deleteButton);
  taskCard.append(actions);
  
  return taskCard;
}


function getVisibleTasks(): Task[] {
  const searchInput = document.querySelector<HTMLInputElement>("#task-search");
  const statusFilter = document.querySelector<HTMLSelectElement>("#status-filter");
  const priorityFilter = document.querySelector<HTMLSelectElement>("#priority-filter");
  const sortOrder = document.querySelector<HTMLSelectElement>("#sort-order");

  const query = searchInput?.value ?? "";
  const status = statusFilter?.value ?? "all";
  const priority = priorityFilter?.value ?? "all";
  const sort = sortOrder?.value ?? "default";

  let visibleTasks = searchTasks(query);

  if (status !== "all") {
    visibleTasks = visibleTasks.filter((task) => task.status === status);
  }

  if (priority !== "all") {
    visibleTasks = visibleTasks.filter((task) => task.priority === priority);
  }

  switch (sort) {
    case "title":
      visibleTasks = getSortedTasks(visibleTasks);
      break;
    case "priority":
      visibleTasks = getTasksSortedByPriority(visibleTasks);
      break;
  }

  return visibleTasks;
}


function resetFilters(): void {
  const searchInput = document.querySelector<HTMLInputElement>("#task-search");
  const statusFilter = document.querySelector<HTMLSelectElement>("#status-filter");
  const priorityFilter = document.querySelector<HTMLSelectElement>("#priority-filter");
  const sortOrder = document.querySelector<HTMLSelectElement>("#sort-order");

  if (searchInput){
    searchInput.value = "";
  }

  if (statusFilter){
    statusFilter.value = "all";
  }

  if (priorityFilter){
    priorityFilter.value = "all";
  }

  if (sortOrder){
    sortOrder.value = "default";
  }
  
  savePreferences();
  renderApp();
}


function setElementText(selector: string, text: string): void {
  const element = document.querySelector(selector);

  if (element) {
    element.textContent = text;
  }
}



// ========================================
// Rendering
// ========================================

function showFormError(message: string): void {
  const errorElement = document.querySelector("#form-error");

  if (errorElement) {
    errorElement.textContent = message;
  }
}


function openTaskForm(task?: Task): void {
  const formSection = document.querySelector<HTMLElement>("#task-form-section");
  const form = document.querySelector<HTMLFormElement>("#task-form");
  const formHeading = document.querySelector("#form-heading");
  const titleInput = document.querySelector<HTMLInputElement>("#task-title");
  const descriptionInput = document.querySelector<HTMLTextAreaElement>("#task-description");
  const priorityInput = document.querySelector<HTMLSelectElement>("#task-priority");
  const estimatedMinutesInput = document.querySelector<HTMLInputElement>("#task-estimated-minutes");

  if (!(formSection && form && formHeading && titleInput && descriptionInput && priorityInput && estimatedMinutesInput)) {
    return;
  }

  form.reset();
  showFormError("");

  if (task) {
    editingTaskId = task.id;
    formHeading.textContent = "Edit task";

    titleInput.value = task.title;
    descriptionInput.value = task.description ?? "";
    priorityInput.value = task.priority;
    estimatedMinutesInput.valueAsNumber = task.estimatedMinutes;
  } else {
    editingTaskId = null;
    formHeading.textContent = "New task";
  }

  formSection.hidden = false;
}


function closeTaskForm(): void {
  const formSection = document.querySelector<HTMLElement>("#task-form-section");
  const form = document.querySelector<HTMLFormElement>("#task-form");

  if (formSection && form) {
    form.reset();
    showFormError("");
    formSection.hidden = true;
    editingTaskId = null;
  }
}


function renderTasks(taskList: Task[] = tasks): void {
  const taskListElement = document.querySelector("#task-list");
  const emptyState = document.querySelector<HTMLElement>("#empty-state");

  if (!taskListElement || !emptyState) {
    return;
  }

  const taskCount = document.querySelector("#task-count");

  if (taskCount) {
    taskCount.textContent = `${taskList.length} tasks`;
  }

  taskListElement.replaceChildren();

  emptyState.hidden = taskList.length !== 0;
  emptyState.textContent = getTaskCount() > 0 ? "No tasks match your search or filters." : "No tasks available.";

  taskList.forEach((task) => {
    const taskCard = createTaskCard(task);
    taskListElement.append(taskCard);
  })
}


function renderStatistics(): void {
  const totalTasks = getTaskCount();
  const todoTasks = getTasksByStatus("todo").length;
  const inProgressTasks = getTasksByStatus("in-progress").length;
  const completedTasks = getCompletedTasks().length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  setElementText("#total-tasks", String(totalTasks));
  setElementText("#todo-tasks", String(todoTasks));
  setElementText("#in-progress-tasks", String(inProgressTasks));
  setElementText("#completed-tasks", String(completedTasks));
  setElementText("#completion-rate", `${completionRate}%`);

  const completionProgressElement = document.querySelector<HTMLProgressElement>("#completion-progress");

  if (completionProgressElement) {
    completionProgressElement.value = completionRate;
    completionProgressElement.textContent = `${completionRate}%`;
  }
}


function renderApp(): void {
  renderTasks(getVisibleTasks());
  renderStatistics();
}


// ========================================
// Event handling
// ========================================

function setElementListener<T extends HTMLInputElement | HTMLSelectElement>(selector: string, listener: "input" | "change"): void {
  const element = document.querySelector<T>(selector);

  if (element) {
    element.disabled = false;
    element.addEventListener(listener, () => {
      savePreferences();
      renderApp();
    });
  }
}


function initializeResetButton(): void {
  const resetButton = document.createElement("button");
  resetButton.type = "button";
  resetButton.id = "reset-filters";
  resetButton.textContent = "Reset filters";
  resetButton.classList.add("button");
  resetButton.addEventListener("click", () => {
    resetFilters();
    renderApp();
  });

  const toolbar = document.querySelector(".toolbar");
  toolbar?.append(resetButton);
}


function initializeClearButton(): void {
  const clearButton = document.createElement("button");
  clearButton.type = "button";
  clearButton.id = "clear-tasks";
  clearButton.textContent = "Clear all tasks";
  clearButton.classList.add("button", "button-danger");
  clearButton.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear all tasks?")) {
      clearTasks();
      renderApp();
    }
  });

  const toolbar = document.querySelector(".toolbar");
  toolbar?.append(clearButton);

}


function initializeFormEvents(): void {
  const newTaskButton = document.querySelector<HTMLButtonElement>("#new-task-button");
  const formSection = document.querySelector<HTMLElement>("#task-form-section");
  const form = document.querySelector<HTMLFormElement>("#task-form");
  
  const titleInput = document.querySelector<HTMLInputElement>("#task-title");
  const descriptionInput = document.querySelector<HTMLTextAreaElement>("#task-description");
  const priorityInput = document.querySelector<HTMLSelectElement>("#task-priority");
  const estimatedMinutesInput = document.querySelector<HTMLInputElement>("#task-estimated-minutes");

  const cancelTaskButton = document.querySelector<HTMLButtonElement>("#cancel-task-button");

  if (newTaskButton && formSection) {
    newTaskButton.disabled = false;
    newTaskButton.addEventListener("click", () => {
      openTaskForm();
    });
  }

  if (cancelTaskButton) {
    cancelTaskButton.addEventListener("click", closeTaskForm);
  }

  if (form && titleInput && descriptionInput && priorityInput && estimatedMinutesInput) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      // Clear previous error message
      showFormError("");

      // Read form values
      const title = titleInput.value.trim();
      const description = descriptionInput.value.trim();
      const priority = priorityInput.value;
      const estimatedMinutes = estimatedMinutesInput.valueAsNumber;

      // Validate prority
      if (!(priority === "low" || priority === "medium" || priority === "high")) {
        showFormError("Invalid priority.");
        return;
      }

      // Validate task
      const validationError = validateTask(title, estimatedMinutes);
      if (validationError !== null) {
        showFormError(validationError);
        return;
      }

      if (editingTaskId !== null) {
        // Edit task
        const editingTask = getTaskById(editingTaskId);
        if (!editingTask) {
          showFormError("Task not found.");
          return;
        }
        updateTask(editingTaskId, title, priority, estimatedMinutes, description);
      } else {
        // Create task
        const task = addTask(title, priority, estimatedMinutes, description);
        if (!task) {
          showFormError("Could not create task.")
          return;
        }
      }

      renderApp();
      closeTaskForm();
    });
  }
}


function initializeEvents(): void {
  setElementListener<HTMLInputElement>("#task-search", "input");
  setElementListener<HTMLSelectElement>("#status-filter", "change");
  setElementListener<HTMLSelectElement>("#priority-filter", "change");
  setElementListener<HTMLSelectElement>("#sort-order", "change");

  initializeResetButton();
  initializeClearButton();
  initializeFormEvents();
}



// ========================================
// Application
// ========================================

loadLastSaved();
loadPreferences();
tasks.push(...loadTasks());

initializeEvents();
renderApp();
