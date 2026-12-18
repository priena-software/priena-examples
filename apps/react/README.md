# Priena in React

A workbook of two sheets, 1,000 sample shipments and their customers, with a light and a dark theme switched from the header.

## Run it

```sh
npm install
npm run dev
```

Then open http://localhost:5173.

## Add Priena to your own app

```sh
npm install @priena/react @priena/grid
```

| File | What it has |
| --- | --- |
| [`src/App.tsx`](src/App.tsx) | the grid and what it is given |
| [`src/Header.tsx`](src/Header.tsx) | the theme buttons |
| [`src/sheets.ts`](src/sheets.ts) | the two sheets: columns, types, formats, a validation rule |
| [`src/shipments.ts`](src/shipments.ts), [`src/customers.ts`](src/customers.ts) | the sample rows |
| [`src/styles.css`](src/styles.css) | the theme: Priena's colors and font |

Every option: [@priena/react on npm](https://www.npmjs.com/package/@priena/react).
