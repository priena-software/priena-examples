# Controlled Priena grid in React, for coding agents

In this folder the app keeps the rows in React state and the grid asks it for each change. Use it as the model when the app's own state must hold the data. [`README.md`](README.md) says how to run it.

## Where to look up the API

Take every prop, column field and command from one of these two:

- The types of the installed version, in `node_modules/@priena/react/types` and `node_modules/@priena/grid/types`. If the documentation says something else, the types are right for this app.
- The documentation, as Markdown: https://docs.priena.io/react/llms.txt lists its pages. The operations of a change are in https://docs.priena.io/react/data/save-changes.md.

## Add a controlled grid to an app

1. Install `@priena/react` and `@priena/grid` at the same version. The app needs React 17, 18 or 19.
2. Import `@priena/grid/styles.css` once, in the file that starts the app (here `src/main.tsx`).
3. Give the element around `<PrienaGrid />` a height. The grid fills that element, so with no height it shows nothing.
4. Pass `rows` and `onDataChange`. Without `onDataChange` the grid is read-only.
5. Apply every change to a copy of the rows and pass the copy as the new `rows`, as `applyChange` does in `App.tsx`.
6. Run the app's type check and build (here `npm run build` in `apps/react`), then open the page, edit a cell and undo the edit.

## Apply a change

- Pass a new array, with a new object for each changed row. If you pass the same array again, the grid does not read it again.
- Apply the change to the newest rows: `setRows((current) => applyChange(current, change))`.
- An undo and a redo arrive in `onDataChange` too. Do not keep a second history.
- A `cells` operation is not an array. Read it with `for...of`.
- A cleared cell gets `""`, in a column of numbers too.

## Which operations arrive

| The grid has | Operations to apply |
| --- | --- |
| `rows` and `onDataChange`, as here | `cells` |
| `allowAddRows` too | `addRows`, and `removeRows` when an undo takes back added rows |
| `rowKey` too | `sortRows`, since the user can then sort |
| `rowKey` and `rowActions` too | `addRows`, `removeRows` and `moveRows`, by the actions in `rowActions` |

If you add one of these options, extend `applyChange` in the same step. An operation that it skips is lost.

## Columns

This example passes no `columns`, so the grid shows every field of the rows. A column listed in `columns` is text unless it has a `type`, and a number typed into it is stored as a string. Give a column of numbers `type: { kind: "auto" }`. Keep `columns` outside the component, or memoize them.
