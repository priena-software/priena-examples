# Priena in React, for coding agents

This folder is a working app with Priena, a page for each scenario. Use the scenario closest to your task as the model: [`src/Workbook`](src/Workbook) (several sheets, the grid keeps the rows) or [`src/Controlled`](src/Controlled) (the app keeps the rows). Each has its own `AGENTS.md`. [`README.md`](README.md) says how to run the app.

## Where to look up the API

Take every prop, column field and command from one of these two:

- The types of the installed version, in `node_modules/@priena/react/types` and `node_modules/@priena/grid/types`. If the documentation says something else, the types are right for this app.
- The documentation, as Markdown: https://docs.priena.io/react/llms.txt lists its pages.

## Add Priena to an app

1. Install `@priena/react` and `@priena/grid` at the same version. The app needs React 17, 18 or 19.
2. Import `@priena/grid/styles.css` once, in the file that starts the app (here `src/main.tsx`).
3. Give the element around `<PrienaGrid />` a height. The grid fills that element, so with no height it shows nothing. In `src/Workbook` it is `.sheet` in `src/styles.css`.
4. Choose who keeps the data, by the table below.
5. Run the app's type check and build (here `npm run build`), then open the page, edit a cell and see the change arrive in `onDataChange`.

## Who keeps the data

| Pass | Who keeps the rows | How edits work |
| --- | --- | --- |
| `defaultRows`, or `defaultSheets` for several sheets | The grid | It copies the rows once. `onDataChange` reports an edit already made. Read the rows back with `getRows()` or `getSheets()` on the ref. |
| `rows`, or `sheets` for several sheets | The app | `onDataChange` asks for an edit. Apply it and pass a new `rows` array. Without `onDataChange` the grid is read-only. |
| `source`, from `useRemoteSource` | The server | The grid loads the visible rows and some rows around them. `rowKey` and `onDataChange` go on the source. Sort, filter and find do not work on it yet and are refused with `NOT_SUPPORTED`. |

With `defaultRows` or `defaultSheets`, passing new ones later changes nothing. If the app's own state must drive the grid, use `rows`, as `src/Controlled` does.

With `defaultSheets` or `sheets`, `onDataChange` goes on each sheet. Sheets that the user adds or duplicates have none, so save them with `getSheets()`.

## Columns

- A column listed in `columns` is text unless it has a `type`, and a number typed into it is stored as a string. Give a column of numbers `type: { kind: "auto" }`.
- Store dates as ISO strings, such as `"2026-03-15"`, with `type: { kind: "date" }`.
- `format` changes how a value looks. `validation` marks or refuses a wrong value. Neither changes the type.
- Set `rowKey` to a field that is unique in every row, so that a change names its rows by key.
- Keep `columns` and the sheets outside the component, as `src/Workbook/sheets.ts` does, or memoize them.

## Add a scenario

Put its code in `src/<Scenario>/`, with a `README.md` and an `AGENTS.md`, and import nothing from another scenario. Add its page to `src/main.tsx` and its row to [`README.md`](README.md).

## Theme

The grid reads `color-scheme` and the `--priena-*` CSS variables from the page. Set them in CSS, as `src/styles.css` does. The variables are listed at https://docs.priena.io/react/api/css-variables.md.
