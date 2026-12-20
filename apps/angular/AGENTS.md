# Priena in Angular, for coding agents

This folder is a working Priena workbook. Use it as the model when you add Priena to another app. [`README.md`](README.md) says how to run it and what each file has.

## Where to look up the API

Take every prop, column field and command from one of these two:

- The types of the installed version, in `node_modules/@priena/angular/types` and `node_modules/@priena/grid/types`. If the documentation says something else, the types are right for this app.
- The documentation, as Markdown: https://docs.priena.io/angular/llms.txt lists its pages.

## Add Priena to an app

1. Install `@priena/angular` and `@priena/grid` at the same version. The app needs Angular 20, 21 or 22.
2. Import `@priena/grid/styles.css` once, in the global styles (here the first line of `src/styles.css`).
3. Give the element around `<priena-grid>` a height. The grid fills that element, so with no height it shows nothing. Here it is `.sheet` in `src/styles.css`.
4. Choose who keeps the data, by the table below.
5. Run the app's type check and build (here `npm run build`), then open the page, edit a cell and see the change arrive in `onDataChange`.

## Who keeps the data

| Pass | Who keeps the rows | How edits work |
| --- | --- | --- |
| `defaultRows`, or `defaultSheets` for several sheets | The grid | It copies the rows once. `onDataChange` reports an edit already made. Read the rows back with `getRows()` or `getSheets()` on the component, reached with `viewChild`. |
| `rows`, or `sheets` for several sheets | The app | `onDataChange` asks for an edit. Apply it and pass a new `rows` array. Without `onDataChange` the grid is read-only. |
| `source`, from `injectRemoteSource` | The server | The grid loads the visible rows and some rows around them. `rowKey` and `onDataChange` go on the source. Sort, filter and find do not work on it yet and are refused with `NOT_SUPPORTED`. |

This example uses `defaultSheets`, so passing new `defaultRows` later changes nothing. If the app's own state must drive the grid, use `rows`.

With `defaultSheets` or `sheets`, `onDataChange` goes on each sheet. Sheets that the user adds or duplicates have none, so save them with `getSheets()`.

## Columns

- A column listed in `columns` is text unless it has a `type`, and a number typed into it is stored as a string. Give a column of numbers `type: { kind: "auto" }`.
- Store dates as ISO strings, such as `"2026-03-15"`, with `type: { kind: "date" }`.
- `format` changes how a value looks. `validation` marks or refuses a wrong value. Neither changes the type.
- Set `rowKey` to a field that is unique in every row, so that a change names its rows by key.
- Keep `columns` and the sheets in a module of their own, as `src/app/sheets.ts` does, or in a field of the component.

## Angular

- Callbacks are inputs: write `[onDataChange]="save"`. `(onDataChange)` does not work. Make `save` an arrow function in a field, so that `this` is the component.
- Copy `query.worker.js` of `@priena/grid` into the app with an entry in the build `assets` of `angular.json`, as this example does: `{ "glob": "query.worker.js", "input": "node_modules/@priena/grid", "output": "/" }`. With the file, the grid filters and searches off the page's main thread. Without it, the results are the same and a large sheet takes longer.

## Theme

The grid reads `color-scheme` and the `--priena-*` CSS variables from the page. Set them in CSS, as `src/styles.css` does. The variables are listed at https://docs.priena.io/angular/api/css-variables.md.
