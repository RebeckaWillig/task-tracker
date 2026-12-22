import { loadTasks, loadPreferences, loadLastSaved } from "./storage.js"
import { initializeTasks } from "./tasks.js";
import { initializeEvents } from "./events.js";
import { renderApp } from "./render.js";


loadLastSaved();
loadPreferences();
initializeTasks(loadTasks());
initializeEvents();
renderApp();
