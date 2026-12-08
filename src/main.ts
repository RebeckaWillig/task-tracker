// Start message
console.log("Welcome to Task Tracker!");
console.log("Version 1.0.0");
console.log("Application started");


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

console.log(remainingMinutes);
console.log(exceededMinutes);


let timeUsedPercentage = (spentMinutes / estimatedMinutes) * 100;
console.log(timeUsedPercentage);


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

console.log(priorityLabel);


// Task status
let status = isCompleted ? "Completed" : "Not completed";

console.log(status)


// Task title and description
let title = taskTitle || "Untitled task";
let description = taskDescription || "No description provided";

console.log(title);
console.log(description);


