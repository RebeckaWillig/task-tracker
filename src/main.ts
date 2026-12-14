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



// ========================================
// Application
// ========================================

// Test statistics with no tasks
console.log("\n--- Empty application ---");

displayStatistics();

// Create tasks
console.log("\n--- Create tasks ---");

const firstTask = addTask(
    "Learn TypeScript",
    "high",
    60,
    "Practice TypeScript fundamentals"
);

const secondTask = addTask(
    "Practice CSS",
    "medium",
    45,
    "Practice CSS layouts"
);

const thirdTask = addTask(
    "Learn Git",
    "low",
    30
);

const fourthTask = addTask(
    "Update portfolio",
    "medium",
    120,
    "Add recent projects to portfolio"
);

const fifthTask = addTask(
    "Read documentation",
    "low",
    30
);

// Display all tasks
console.log("\n--- All tasks ---");

displayTasks(getTasks());

// Find a task
console.log("\n--- Find task ---");

if (firstTask) {
    console.log(getTaskById(firstTask.id));
}

// Update a task
console.log("\n--- Update task ---");

if (secondTask) {
    updateTask(
        secondTask.id,
        "Practice modern CSS",
        "high",
        90,
        "Practice Flexbox and Grid"
    );
}

// Register spent time
console.log("\n--- Register spent time ---");

if (firstTask) {
    addSpentTime(firstTask.id, 30);
    addSpentTime(firstTask.id, 40);
}

if (secondTask) {
    addSpentTime(secondTask.id, 20);
}

if (thirdTask) {
    addSpentTime(thirdTask.id, 15);
}

// Update task statuses
console.log("\n--- Update task statuses ---");

if (firstTask) {
    updateTaskStatus(firstTask.id, "in-progress");
    updateTaskStatus(firstTask.id, "completed");
}

if (secondTask) {
    updateTaskStatus(secondTask.id, "in-progress");
}

if (thirdTask) {
    updateTaskStatus(thirdTask.id, "in-progress");
    updateTaskStatus(thirdTask.id, "todo");
}

if (fourthTask) {
    updateTaskStatus(fourthTask.id, "completed");
}

// Remove a task
console.log("\n--- Remove task ---");

if (fifthTask) {
    removeTask(fifthTask.id);
}

// Display updated task list
console.log("\n--- Updated task list ---");

displayTasks();

// Search for tasks
console.log("\n--- Search results: learn ---");

displayTasks(searchTasks("learn"));

// Test case-insensitive search
console.log("\n--- Search results: LEARN ---");

displayTasks(searchTasks("LEARN"));

// Search without matches
console.log("\n--- Search results: Python ---");

displayTasks(searchTasks("Python"));

// Display tasks by status
console.log("\n--- To do tasks ---");

displayTasks(getTasksByStatus("todo"));

console.log("\n--- In progress tasks ---");

displayTasks(getTasksByStatus("in-progress"));

console.log("\n--- Completed tasks ---");

displayTasks(getCompletedTasks());

console.log("\n--- Pending tasks ---");

displayTasks(getPendingTasks());

// Display sorted tasks
console.log("\n--- Sorted tasks ---");

displayTasks(getSortedTasks());

// Verify that the original order is unchanged
console.log("\n--- Original task order ---");

displayTasks();

// Display statistics
console.log("\n--- Application statistics ---");

displayStatistics();

// Create a backup
console.log("\n--- Create backup ---");

const backupTasks = getBackup();

const backupTask = backupTasks[0];

if (backupTask) {
    backupTask.title = "Modified backup task";
    backupTask.priority = "low";
    backupTask.status = "todo";
}

console.log("Original tasks:");
console.log(tasks);

console.log("\nBackup tasks:");
console.log(backupTasks);

// Test invalid task information
console.log("\n--- Test invalid task information ---");

addTask("", "medium", 30);
addTask("   ", "medium", 30);
addTask("Invalid estimated time", "medium", -10);
addTask("Zero estimated time", "medium", 0);
addTask("Invalid number", "medium", NaN);

// Test invalid updates
console.log("\n--- Test invalid updates ---");

if (firstTask) {
    updateTask(firstTask.id, "", "high", 60);
    updateTask(firstTask.id, "Invalid update", "high", -20);
}

// Test invalid spent time
console.log("\n--- Test invalid spent time ---");

if (firstTask) {
    addSpentTime(firstTask.id, -10);
    addSpentTime(firstTask.id, 0);
    addSpentTime(firstTask.id, NaN);
}

// Test invalid IDs
console.log("\n--- Test invalid IDs ---");

console.log(getTaskById("invalid-id"));

updateTask("invalid-id", "Unknown task", "medium", 30);
updateTaskStatus("invalid-id", "completed");
addSpentTime("invalid-id", 20);
removeTask("invalid-id");

// Test an empty task list
console.log("\n--- Empty task list ---");

displayTasks([]);

// Display final result
console.log("\n--- Final task list ---");

displayTasks();

displayStatistics();
