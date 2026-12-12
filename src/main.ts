// // Task information
// const appName = "Task Tracker";
// const appVersion = "1.0.0";
// let taskTitle = "Learn TypeScript"
// let taskDescription = "Practice TypeScript fundamentals";
// let priority = 3;
// let estimatedMinutes = 60;
// let spentMinutes = 20;
// let isCompleted = false;


// // Task time
// let remainingMinutes = estimatedMinutes - spentMinutes;
// let exceededMinutes = 0;

// if (remainingMinutes < 0) {
//   exceededMinutes = -remainingMinutes
//   remainingMinutes = 0;
// }

// let timeUsedPercentage = (spentMinutes / estimatedMinutes) * 100;


// // Task priority
// let priorityLabel: string;
// switch (priority) {
//   case 1:
//     priorityLabel = "Low";
//     break;
//   case 2:
//     priorityLabel = "Medium";
//     break;
//   case 3:
//     priorityLabel = "High";
//     break;
//   default:
//     priorityLabel = "Unknown";
//     break;
// }


// // Task status
// let status: string;

// if (isCompleted) {
//   status = "Completed";
// } else if (spentMinutes > 0) {
//   status = "In progress";
// } else {
//   status = "Not started";
// }


// // Task title and description
// let title = taskTitle || "Untitled task";
// let description = taskDescription || "No description provided";


// // Print task information
// console.log(
// `================================
//   Task Tracker – Version 1.0.0
// ================================

// Title: ${taskTitle}
// Description: ${taskDescription}

// Priority: ${priorityLabel}
// Status: ${status}

// --------------------------------
// Time information
// --------------------------------

// Estimated time: ${estimatedMinutes} minutes
// Spent time: ${spentMinutes} minutes
// Remaining time: ${remainingMinutes} minutes
// Exceeded time: ${exceededMinutes} minutes
// Time used: ${timeUsedPercentage}%

// ================================`
// )


// // Warning messages
// if (!isCompleted) {
//   if (priority === 3) {
//     console.log("Warning: This task has high priority!")
//   }
//   if (estimatedMinutes === spentMinutes) {
//     console.log("Warning: No estimated time remaining!")
//   } else if (exceededMinutes > 0) {
//     console.log("Warning: Estimated time exceeded!")
//   }
// } else {
//   console.log("Great job! This task is completed.")
// }



// // ========================================
// // GLOBAL VARIABLES
// // ========================================

// const tasks: string[] = [
//   "Learn TypeScript",
//   "Practice CSS",
//   "Learn Git",
//   "Update portfolio",
//   "Read documentation"
// ];



// // ========================================
// // FUNCTIONS
// // ========================================

// function taskExists(title: string): boolean {
//   return tasks.some(
//     (task) => task.toLowerCase === title.toLowerCase
//   );
// }


// function addTask(title: string): void {
//   const trimmedTitle = title.trim();

//   if (trimmedTitle === "") {
//     console.log("Task title cannot be empty!");
//     return;
//   }

//   if (taskExists(trimmedTitle)) {
//     console.log("Task already exists!");
//     return;
//   }

//   tasks.push(trimmedTitle);
//   console.log(`Task added: ${trimmedTitle}`);
// }


// function removeTask(title: string): void {
//   const index = tasks.indexOf(title);
  
//   if (index === -1) {
//     console.log("Task not found!");
//     return;
//   }

//   tasks.splice(index, 1);
//   console.log(`Task removed: ${title}`);
// }


// function displayTasks(taskList: string[] = tasks): void {
//   console.log(
// `
// ================================
//           TASK TRACKER
// ================================
// `
//   );

//   if (taskList.length === 0) {
//     console.log("No tasks available.")
//   } else {
//     taskList.forEach((task, index) => {
//       console.log(`${index + 1}. ${task}`);
//     });
//   }

//   console.log(
// `
// --------------------------------
// Total tasks: ${getTaskCount(taskList)}
// ================================
// `
//   );
// }


// function getTaskCount(taskList: string[] = tasks): number {
//   return taskList.length;
// }


// function searchTasks(query: string): string[] {
//   const searchQuery = query.toLowerCase();

//   return tasks.filter(
//     (task) => task.toLocaleLowerCase().includes(searchQuery)
//   );
// }


// function getSortedTasks(): string[] {
//   return tasks.toSorted();
// }


// function getBackup(): string[] {
//   return [...tasks];
// }


// function clearTasks(): void {
//   tasks.splice(0, tasks.length);
//   console.log("All tasks removed!")
// }


// function getTaskTitles(taskList: string[] = tasks): string[] {
//   return taskList.map(
//     (task => task.toUpperCase())
//   );
// }


// function getTaskTitleLengths(taskList: string[] = tasks): number[] {
//   return taskList.map(
//     (task) => task.length
//   );
// }


// function hasLongTasks(taskLength: number, taskList: string[] = tasks): boolean {
//   return taskList.some(
//     (task) => task.length > taskLength
//   );
// }


// function getTotalCharacters(taskList: string[] = tasks): number {
//   return taskList.reduce(
//     (sum, task) => sum + task.length, 0
//   );
// }


// // ========================================
// // APPLICATION
// // ========================================


// console.log(getTaskTitles());
// console.log(getTaskTitleLengths());
// console.log(hasLongTasks(17));
// console.log(getTotalCharacters());

// addTask("LEARN TYPESCRIPT");
// console.log(tasks);


// ========================================
// Types
// ========================================

type Task = {
  id: string;
  title: string;
  description?: string;
  priority: number;
  isCompleted: boolean;
  estimatedMinutes: number;
  spentMinutes: number;
  createdAt: string;
};



// ========================================
// Data
// ========================================

const tasks: Task[] = [];



// ========================================
// Functions
// ========================================

function validateTask(trimmedTitle: string, priority: number, estimatedMinutes: number): boolean {
  if (trimmedTitle === "") {
    console.log("Task title cannot be empty!");
    return false;
  }

  if (![1, 2, 3].includes(priority)) {
    console.log("Priority must be 1, 2 or 3!");
    return false;
  }

  if (!(Number.isFinite(estimatedMinutes) && estimatedMinutes > 0)) {
    console.log("Estimated time must be greater than zero!");
    return false;
  }

  return true;
}


function addTask(title: string, priority: number, estimatedMinutes: number, description?: string): Task | undefined {
  const trimmedTitle = title.trim();

  if (!validateTask(trimmedTitle, priority, estimatedMinutes)) {
    return undefined;
  }

  const task: Task = {
    id: crypto.randomUUID(),
    title: trimmedTitle,
    description: description?.trim() || "No description provided",
    priority,
    estimatedMinutes,
    spentMinutes: 0,
    isCompleted: false,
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


function updateTask(id: string, title: string, priority: number, estimatedMinutes: number, description?: string): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found");
    return;
  }

  const trimmedTitle = title;

  if (!validateTask(trimmedTitle, priority, estimatedMinutes)) {
    return;
  }

  task.title = trimmedTitle;
  task.description = description?.trim() || "No description provided";
  task.priority = priority;
  task.estimatedMinutes = estimatedMinutes;

  console.log(`Task updated: ${task.title}`);
}


function completeTask(id: string): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found");
    return;
  }

  task.isCompleted = true;
  console.log(`Task completed: ${task.title}`);
}


function reopenTask(id: string): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found");
    return;
  }

  task.isCompleted = false;
  console.log(`Task reopened: ${task.title}`);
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


function getCompletedTasks(): Task[] {
  return tasks.filter(
    (task) => task.isCompleted
  );
}


function getPendingTasks(): Task[] {
  return tasks.filter(
    (task) => !task.isCompleted
  );
}


function getSortedTasks(): Task[] {
  return tasks.toSorted(
    (a, b) => a.title.localeCompare(b.title)
  );
}


function getPriorityLabel(priority: number): string {
  switch (priority) {
    case 1:
      return "Low";
    case 2:
      return "Medium";
    case 3:
      return "High";
    default:
      return "Unknown";
  }
}


function getStatusLabel(isCompleted: boolean): string {
  return isCompleted ? "Completed" : "Not completed";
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
Description: ${task.description}
Priority: ${getPriorityLabel(task.priority)}
Status: ${getStatusLabel(task.isCompleted)}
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
  const completedTasks = getCompletedTasks().length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  console.log(
`
================================
          STATISTICS
================================

Total tasks: ${totalTasks}
Completed: ${completedTasks}
Pending: ${pendingTasks}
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

// Create tasks
console.log("\n--- Create tasks ---");

const firstTask = addTask(
    "Learn TypeScript",
    3,
    60,
    "Practice TypeScript fundamentals"
);

const secondTask = addTask(
    "Practice CSS",
    2,
    45,
    "Practice CSS layouts"
);

const thirdTask = addTask(
    "Learn Git",
    1,
    30
);

const fourthTask = addTask(
    "Update portfolio",
    2,
    120,
    "Add recent projects to portfolio"
);

const fifthTask = addTask(
    "Read documentation",
    1,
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
        3,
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

// Complete tasks
console.log("\n--- Complete tasks ---");

if (firstTask) {
    completeTask(firstTask.id);
}

if (thirdTask) {
    completeTask(thirdTask.id);
}

if (fourthTask) {
    completeTask(fourthTask.id);
}

// Reopen a task
console.log("\n--- Reopen task ---");

if (thirdTask) {
    reopenTask(thirdTask.id);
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

// Display completed tasks
console.log("\n--- Completed tasks ---");

displayTasks(getCompletedTasks());

// Display pending tasks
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
    backupTask.priority = 1;
}

console.log("Original tasks:");
console.log(tasks);

console.log("\nBackup tasks:");
console.log(backupTasks);

// Test invalid task information
console.log("\n--- Test invalid task information ---");

addTask("", 2, 30);
addTask("   ", 2, 30);
addTask("Invalid priority", 5, 30);
addTask("Invalid estimated time", 2, -10);
addTask("Zero estimated time", 2, 0);
addTask("Invalid number", 2, NaN);

// Test invalid updates
console.log("\n--- Test invalid updates ---");

if (firstTask) {
    updateTask(firstTask.id, "", 3, 60);
    updateTask(firstTask.id, "Invalid update", 8, 60);
    updateTask(firstTask.id, "Invalid update", 3, -20);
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

updateTask("invalid-id", "Unknown task", 2, 30);
completeTask("invalid-id");
reopenTask("invalid-id");
addSpentTime("invalid-id", 20);
removeTask("invalid-id");

// Test an empty task list
console.log("\n--- Empty task list ---");

displayTasks([]);

// Display final result
console.log("\n--- Final task list ---");

displayTasks();

displayStatistics();