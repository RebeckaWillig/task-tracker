// Task information
const appName = "Task Tracker";
const appVersion = "1.0.0";
let taskTitle = "Learn TypeScript"
let taskDescription = "Practice TypeScript fundamentals";
let priority = 3;
let estimatedMinutes = 60;
let spentMinutes = 20;
let isCompleted = false;


// Task time
let remainingMinutes = estimatedMinutes - spentMinutes;
let exceededMinutes = 0;

if (remainingMinutes < 0) {
  exceededMinutes = -remainingMinutes
  remainingMinutes = 0;
}

let timeUsedPercentage = (spentMinutes / estimatedMinutes) * 100;


// Task priority
let priorityLabel: string;
switch (priority) {
  case 1:
    priorityLabel = "Low";
    break;
  case 2:
    priorityLabel = "Medium";
    break;
  case 3:
    priorityLabel = "High";
    break;
  default:
    priorityLabel = "Unknown";
    break;
}


// Task status
let status: string;

if (isCompleted) {
  status = "Completed";
} else if (spentMinutes > 0) {
  status = "In progress";
} else {
  status = "Not started";
}


// Task title and description
let title = taskTitle || "Untitled task";
let description = taskDescription || "No description provided";


// Print task information
console.log(
`================================
  Task Tracker – Version 1.0.0
================================

Title: ${taskTitle}
Description: ${taskDescription}

Priority: ${priorityLabel}
Status: ${status}

--------------------------------
Time information
--------------------------------

Estimated time: ${estimatedMinutes} minutes
Spent time: ${spentMinutes} minutes
Remaining time: ${remainingMinutes} minutes
Exceeded time: ${exceededMinutes} minutes
Time used: ${timeUsedPercentage}%

================================`
)


// Warning messages
if (!isCompleted) {
  if (priority === 3) {
    console.log("Warning: This task has high priority!")
  }
  if (estimatedMinutes === spentMinutes) {
    console.log("Warning: No estimated time remaining!")
  } else if (exceededMinutes > 0) {
    console.log("Warning: Estimated time exceeded!")
  }
} else {
  console.log("Great job! This task is completed.")
}



