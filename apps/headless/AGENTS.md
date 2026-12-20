# Headless Priena workbook in Node.js, for coding agents

This folder is a workbook with no grid: code changes and reads the data, and nothing is drawn. Use it as the model for a script or a server that works with a workbook. [`README.md`](README.md) says how to run it.

## Where to look up the API

Take every option and command from one of these two:

- The types of the installed version, in `node_modules/@priena/grid/types`. If the documentation says something else, the types are right for this app.
- The documentation, as Markdown: https://docs.priena.io/javascript/code/run-without-a-grid.md for the options and methods, https://docs.priena.io/javascript/api/commands.md for the commands.

## Add a headless workbook to an app

1. Install `@priena/grid`. It needs Node.js 22 or later, and the app must use ES modules (`"type": "module"`).
2. Make the workbook with `createWorkbook` and `defaultRows`. Do not import the stylesheet.
3. Change the data with `execute`, as `index.js` does.
4. Call `destroy()` when the code is done with the workbook. After it, `getRows()` returns `undefined`.

## Run a command

- `execute` answers at once. `refused` means that nothing was written, and `reason.code` says why. `started` does not mean that every cell was written: await `result` and read its `status`.
- `setValues` names rows by place or by key. This example uses a place: `{ type: "span", order: "view", start: 0, end: 1 }`, where `end` is exclusive. To name rows by key, set `rowKey` on the workbook and pass `{ type: "keys", keys: ["inv-42"] }`.
- Change the data through commands only. An edit of the objects in `defaultRows` is not a change of the workbook and has no undo.

## What needs a grid

- `select`, `showSheet` and `reveal` are refused with the code `NOT_SUPPORTED_HERE`.
- The job that `export` returns has no `blob()`. Take the file with `bytes()`.
