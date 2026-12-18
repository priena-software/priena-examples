import { createGrid } from "@priena/grid";
import "@priena/grid/styles.css";
import { SHEET_ACTIONS, SHEETS } from "./sheets.js";
import "./styles.css";

createGrid(document.getElementById("sheet"), {
  defaultSheets: SHEETS,
  sheetActions: SHEET_ACTIONS,
  toolbar: true,
});

const themes = document.querySelectorAll("[data-theme-choice]");
for (const button of themes) {
  button.addEventListener("click", () => {
    for (const each of themes) each.ariaPressed = String(each === button);
    // The grid watches `data-theme` and repaints by itself.
    document.documentElement.dataset.theme = button.dataset.themeChoice;
  });
}
