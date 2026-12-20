import type { ComponentType } from "react";
import { createRoot } from "react-dom/client";
import { App as Controlled } from "./Controlled/App";
import { App as Workbook } from "./Workbook/App";
import "@priena/grid/styles.css";
import "./styles.css";

const scenarios: Record<string, ComponentType> = {
  "/": Workbook,
  "/controlled": Controlled,
};

const Scenario = scenarios[location.pathname] ?? Workbook;

createRoot(document.getElementById("root")!).render(<Scenario />);
