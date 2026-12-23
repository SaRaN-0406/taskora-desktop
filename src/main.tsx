import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { MainApp } from "./windows/MainApp";
import { CalendarWidget } from "./windows/CalendarWidget";
import { TasksWidget } from "./windows/TasksWidget";
import { QuickAddWindow } from "./windows/QuickAddWindow";

function WindowRouter() {
  const params = new URLSearchParams(window.location.search);
  const windowType = params.get("window") ?? "main";

  switch (windowType) {
    case "widget-calendar":
      return <CalendarWidget />;
    case "widget-tasks":
      return <TasksWidget />;
    case "quick-add":
      return <QuickAddWindow />;
    case "main":
    default:
      return <MainApp />;
  }
}

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <WindowRouter />
  </React.StrictMode>
);
