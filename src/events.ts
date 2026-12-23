import { validateTask, addTask, updateTask, getTasks, getTaskById, clearTasks, initializeTasks } from "./tasks.js";
import { savePreferences, saveTasks, loadTasks } from "./storage.js";
import { displayFeedback, openTaskForm, closeTaskForm, showFormError, getEditingTaskId, resetFilters, renderApp } from "./render.js";
import { fetchExampleTasks } from "./api.js";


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


function initializeExampleTaskEvents(): void {
  const exampleTasksButton = document.querySelector<HTMLButtonElement>("#load-example-tasks-button");

  if (exampleTasksButton) {
    exampleTasksButton.addEventListener("click", async () => {

      if (getTasks().length > 0) {
        displayFeedback("You already have tasks");
        return;
      }

      try {
        exampleTasksButton.disabled = true;
        exampleTasksButton.textContent = "Loading...";
        
        const exampleTasks = await fetchExampleTasks();
        
        if (getTasks().length > 0) {
          displayFeedback("You already have tasks");
          return;
        }

        if (!saveTasks(exampleTasks)) {
          throw new Error("Could not save example tasks");
        }

        initializeTasks(loadTasks());
        renderApp();
        displayFeedback("Example asks loaded successfully")

      } catch (error) {
        console.error(error);
        displayFeedback("Could not load example tasks");
      } finally {
        exampleTasksButton.disabled = false;
        exampleTasksButton.textContent = "Load example tasks";
      }
    });
  }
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

      const editingTaskId = getEditingTaskId();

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


export function initializeEvents(): void {
  setElementListener<HTMLInputElement>("#task-search", "input");
  setElementListener<HTMLSelectElement>("#status-filter", "change");
  setElementListener<HTMLSelectElement>("#priority-filter", "change");
  setElementListener<HTMLSelectElement>("#sort-order", "change");

  initializeResetButton();
  initializeClearButton();
  initializeExampleTaskEvents();
  initializeFormEvents();
}