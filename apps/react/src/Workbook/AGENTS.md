# Priena workbook in React, for coding agents

Use this folder as the model for a workbook of several sheets whose rows the grid keeps. [`README.md`](README.md) says what each file has. How to install Priena and describe columns: [`apps/react/AGENTS.md`](../../AGENTS.md).

- The sheets go in `defaultSheets`. The grid copies them once, so passing other `defaultSheets` later changes nothing. If the app's own state must drive the grid, use [`Controlled`](../Controlled) as the model.
- `onDataChange` goes on each sheet and reports an edit already made. Sheets that the user adds or duplicates have none, so save them with `getSheets()` on the ref.
- `sheetActions` lists what the user can do to the sheets.
- The element around the grid is `.sheet`. Its height comes from `src/styles.css`.
- The theme buttons set `data-theme` on the root element. The grid follows it by itself.
