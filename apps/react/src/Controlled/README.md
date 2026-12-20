# Controlled Priena grid in React

Your app keeps the rows in React state. The grid shows them and asks your app for each change.

## Run the example

You run these commands in [`apps/react`](../..):

```sh
npm install
npm run dev
```

The page is http://localhost:5173/controlled.

## How the app keeps the rows

[`App.tsx`](App.tsx) passes two props to `PrienaGrid`:

| Prop | What it does |
| --- | --- |
| `rows` | It holds the rows that your app keeps. The grid reads the array and never changes it. |
| `onDataChange` | The grid calls it with each change the user makes. An undo and a redo are changes too. |

`applyChange` copies the array and writes the changed cells into the copy. `setRows` then passes the copy to the grid as the new `rows`. If your app does not pass new `rows`, the cells show the old values.

## Which changes the example applies

The example applies edits of cells. The grid has no `rowKey`, so the user cannot sort, insert, delete or move rows.

If you add `rowKey`, the user can sort. `applyChange` must then apply `sortRows` too. [Save changes](https://docs.priena.io/react/data/save-changes/) describes each operation.

## Add a controlled grid to your app

```sh
npm install @priena/react @priena/grid
```

1. You import `@priena/grid/styles.css` once, as [`src/main.tsx`](../main.tsx) does.
2. You give the element around `PrienaGrid` a height. If it has no height, you see nothing.
3. You pass `rows` and `onDataChange`.

If the grid should keep the rows itself, you pass `defaultRows`. [Pass data to the grid](https://docs.priena.io/react/data/pass-data/) compares the two.
