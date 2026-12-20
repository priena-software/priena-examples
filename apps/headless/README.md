# Headless Priena workbook in Node.js

A headless workbook has no grid: your code changes and reads the data, and nothing is drawn. This example makes a workbook in Node.js, changes a cell and undoes the change.

## Run the example

You need Node.js 22 or later.

```sh
npm install
npm start
```

The script prints the rows after the change and after the undo.

## What the script does

[`index.js`](index.js) uses five functions:

| Function | What it does |
| --- | --- |
| `createWorkbook` | It makes a workbook from `defaultRows`. |
| `execute` | It runs a command. Here `setValues` writes a new population in the first row. |
| `getRows` | It returns the rows with every change applied. |
| `undo` | It takes back the last change. |
| `destroy` | It ends the workbook. |

`execute` answers at once: `refused` (nothing was written) or `started`. If the answer is `started`, the script awaits `result` before it reads the rows.

## Add a headless workbook to your app

```sh
npm install @priena/grid
```

`createWorkbook` also runs in a Web Worker and in a page. [Run without a grid](https://docs.priena.io/javascript/code/run-without-a-grid/) lists its options and methods. [Commands](https://docs.priena.io/javascript/api/commands/) lists every command that `execute` takes.
