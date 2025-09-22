import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { worker } from "./mocks/browser.js";
import { seedData } from "./db.js";

// Start MSW in development
if (import.meta.env.DEV) {
  worker.start({
    onUnhandledRequest: 'bypass',
  }).then(() => {
    console.log('MSW started');
    // Seed data after MSW is ready
    seedData();
  });
} else {
  // Seed data directly in production
  seedData();
}

createRoot(document.getElementById("root")).render(<App />);