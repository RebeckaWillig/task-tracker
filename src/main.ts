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



// ========================================
// GLOBAL VARIABLES
// ========================================

const tasks: string[] = [
  "Learn TypeScript",
  "Practice CSS",
  "Learn Git",
  "Update portfolio",
  "Read documentation"
];



// ========================================
// FUNCTIONS
// ========================================

function taskExists(title: string): boolean {
  return tasks.some(
    (task) => task.toLowerCase === title.toLowerCase
  );
}


function addTask(title: string): void {
  const trimmedTitle = title.trim();

  if (trimmedTitle === "") {
    console.log("Task title cannot be empty!");
    return;
  }

  if (taskExists(trimmedTitle)) {
    console.log("Task already exists!");
    return;
  }

  tasks.push(trimmedTitle);
  console.log(`Task added: ${trimmedTitle}`);
}


function removeTask(title: string): void {
  const index = tasks.indexOf(title);
  
  if (index === -1) {
    console.log("Task not found!");
    return;
  }

  tasks.splice(index, 1);
  console.log(`Task removed: ${title}`);
}


function displayTasks(taskList: string[] = tasks): void {
  console.log(
`
================================
          TASK TRACKER
================================
`
  );

  if (taskList.length === 0) {
    console.log("No tasks available.")
  } else {
    taskList.forEach((task, index) => {
      console.log(`${index + 1}. ${task}`);
    });
  }

  console.log(
`
--------------------------------
Total tasks: ${getTaskCount(taskList)}
================================
`
  );
}


function getTaskCount(taskList: string[] = tasks): number {
  return taskList.length;
}


function searchTasks(query: string): string[] {
  const searchQuery = query.toLowerCase();

  return tasks.filter(
    (task) => task.toLocaleLowerCase().includes(searchQuery)
  );
}


function getSortedTasks(): string[] {
  return tasks.toSorted();
}


function getBackup(): string[] {
  return [...tasks];
}


function clearTasks(): void {
  tasks.splice(0, tasks.length);
  console.log("All tasks removed!")
}


function getTaskTitles(taskList: string[] = tasks): string[] {
  return taskList.map(
    (task => task.toUpperCase())
  );
}


function getTaskTitleLengths(taskList: string[] = tasks): number[] {
  return taskList.map(
    (task) => task.length
  );
}


function hasLongTasks(taskLength: number, taskList: string[] = tasks): boolean {
  return taskList.some(
    (task) => task.length > taskLength
  );
}


function getTotalCharacters(taskList: string[] = tasks): number {
  return taskList.reduce(
    (sum, task) => sum + task.length, 0
  );
}


// ========================================
// APPLICATION
// ========================================


console.log(getTaskTitles());
console.log(getTaskTitleLengths());
console.log(hasLongTasks(17));
console.log(getTotalCharacters());

addTask("LEARN TYPESCRIPT");
console.log(tasks);