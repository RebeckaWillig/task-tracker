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



// ========================================
// Data
// ========================================

const tasks: Task[] = [];



// ========================================
// Functions
// ========================================

function validateTask(trimmedTitle: string, estimatedMinutes: number): boolean {
  if (trimmedTitle === "") {
    console.log("Task title cannot be empty!");
    return false;
  }

  if (!(Number.isFinite(estimatedMinutes) && estimatedMinutes > 0)) {
    console.log("Estimated time must be greater than zero!");
    return false;
  }

  return true;
}


function addTask(title: string, priority: Priority, estimatedMinutes: number, description?: string): Task | undefined {
  const trimmedTitle = title.trim();

  if (!validateTask(trimmedTitle, estimatedMinutes)) {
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
  console.log(`Task added: ${task.title}`);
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
    console.log("Task not found");
    return;
  }

  const trimmedTitle = title;

  if (!validateTask(trimmedTitle, estimatedMinutes)) {
    return;
  }

  task.title = trimmedTitle;
  task.description = description?.trim() || undefined;
  task.priority = priority;
  task.estimatedMinutes = estimatedMinutes;

  console.log(`Task updated: ${task.title}`);
}


function updateTaskStatus(id: string, status: TaskStatus): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found");
    return;
  }

  task.status = status;
  console.log(`Task set to ${status}: ${task.title}`);
}


function addSpentTime(id: string, minutes: number): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found");
    return;
  }

  if (!(Number.isFinite(minutes) && minutes > 0)) {
    console.log("Added time must be greater than zero!");
    return;
  }

  task.spentMinutes += minutes;
  console.log(`Added ${minutes} minutes to task: ${task.title}`);
}


function removeTask(id: string): void {
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    console.log("Task not found");
    return;
  }

  const removedTask = tasks[index];
  tasks.splice(index, 1);
  console.log(`Task removed: ${removedTask.title}`);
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


function getSortedTasks(): Task[] {
  return tasks.toSorted(
    (a, b) => a.title.localeCompare(b.title)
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


function displayTask(task: Task, index: number): void {
  let remainingMinutes = task.estimatedMinutes - task.spentMinutes;
  let exceededMinutes = 0;

  if (remainingMinutes < 0) {
    exceededMinutes = -remainingMinutes
    remainingMinutes = 0;
  }

  console.log(
`${index}. ${task.title}
--------------------------------
Description: ${task.description ?? "No description provided"}
Priority: ${getPriorityLabel(task.priority)}
Status: ${getStatusLabel(task.status)}
Estimated time: ${task.estimatedMinutes} minutes
Spent time: ${task.spentMinutes} minutes
Remaining time: ${remainingMinutes} minutes`
  );

  if (exceededMinutes > 0) {
    console.log(`Exceeded time: ${exceededMinutes} minutes`)
  }

console.log(
  `Created: ${new Date(task.createdAt).toLocaleDateString("sv-SE")}
`
  );
}


function displayTasks(taskList: Task[] = tasks): void {
  console.log(
`
================================
          TASK TRACKER
================================
`
  );

  if (taskList.length === 0) {
    console.log("No tasks available.\n")
  } else {
    taskList.forEach((task, index) => {
      displayTask(task, index + 1)
    });
  }

  console.log(
`================================
Total tasks: ${getTaskCount(taskList)}
================================
`
  );
}


function displayStatistics(): void {
  const totalTasks = getTaskCount();
  const todoTasks = getTasksByStatus("todo").length;
  const inProgressTasks = getTasksByStatus("in-progress").length;
  const completedTasks = getCompletedTasks().length;
  const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  console.log(
`
================================
          STATISTICS
================================

Total tasks: ${totalTasks}

To do: ${todoTasks}
In progress: ${inProgressTasks}
Completed: ${completedTasks}

Completion rate: ${completionRate}%

================================`
  )
}


function getBackup(): Task[] {
  return structuredClone(tasks);
}


function createTaskCard(task: Task): HTMLLIElement {
  const taskCard = document.createElement("li");
  taskCard.classList.add("task-card");
  taskCard.dataset.taskId = task.id;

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

  const date = document.createElement("p");
  date.classList.add("task-date");
  date.textContent = `Created: ${new Date(task.createdAt).toLocaleDateString("sv-SE")}`;

  taskCard.append(date);
  
  return taskCard;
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

  taskList.forEach((task) => {
    const taskCard = createTaskCard(task);
    taskListElement.append(taskCard);
  })
}


function setElementText(selector: string, text: string): void {
  const element = document.querySelector(selector);

  if (element) {
    element.textContent = text;
  }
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


// ========================================
// Application
// ========================================

const firstTask = addTask(
    "Learn TypeScript",
    "high",
    60,
    "Practice TypeScript fundamentals"
);

const secondTask = addTask(
    "Practice modern CSS",
    "high",
    90,
    "Practice Flexbox and Grid"
);

addTask("Learn Git", "low", 30);

const fourthTask = addTask(
    "Update portfolio",
    "medium",
    120,
    "Add recent projects to portfolio"
);

if (secondTask) {
    updateTaskStatus(secondTask.id, "in-progress");
    addSpentTime(secondTask.id, 100);
}

if (fourthTask) {
    updateTaskStatus(fourthTask.id, "completed");
}

renderTasks();
renderStatistics();