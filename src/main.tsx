import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

try {
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
} catch (error) {
  const root = document.getElementById("root");
  if (root) {
    root.innerHTML = `
      <div style="padding:2rem;font-family:sans-serif;color:#000">
        <h2>React Render Error</h2>
        <pre>${String(error)}</pre>
      </div>
    `;
  }
  console.error(error);
}
