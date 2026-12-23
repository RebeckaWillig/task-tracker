import type { Task, TaskStatus } from "./types.js";
import { savePreferences } from "./storage.js";
import {
  getTasks,
  updateTaskStatus,
  addSpentTime,
  removeTask,
  searchTasks,
  getTasksByStatus,
  getCompletedTasks,
  getSortedTasks,
  getTasksSortedByPriority,
  getPriorityLabel,
  getStatusLabel,
  getTaskCount
} from "./tasks.js";


let editingTaskId: string | null = null;


export function getEditingTaskId(): string | null {
  return editingTaskId;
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


export function resetFilters(): void {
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


export function displayFeedback(message: string): void {
  const feedbackMessage = document.querySelector<HTMLElement>("#feedback-message");
  
  if (feedbackMessage) {
    feedbackMessage.textContent = message;
    feedbackMessage.hidden = false;
  }
}


function resetFeedback(): void {
  const feedbackMessage = document.querySelector<HTMLElement>("#feedback-message");
  
  if (feedbackMessage) {
    feedbackMessage.textContent = "";
    feedbackMessage.hidden = true;
  }
}


export function showFormError(message: string): void {
  const errorElement = document.querySelector("#form-error");

  if (errorElement) {
    errorElement.textContent = message;
  }
}


export function openTaskForm(task?: Task): void {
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


export function closeTaskForm(): void {
  const formSection = document.querySelector<HTMLElement>("#task-form-section");
  const form = document.querySelector<HTMLFormElement>("#task-form");

  if (formSection && form) {
    form.reset();
    showFormError("");
    formSection.hidden = true;
    editingTaskId = null;
  }
}


function renderTasks(taskList: Task[] = getTasks()): void {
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


export function renderApp(): void {
  renderTasks(getVisibleTasks());
  renderStatistics();
  resetFeedback();
}
