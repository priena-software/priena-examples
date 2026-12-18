# Priena in JavaScript

A workbook of two sheets, 1,000 sample shipments and their customers, with a light and a dark theme switched from the header.

## Run it

```sh
npm install
npm run dev
```

Then open http://localhost:5173.

## Add Priena to your own app

```sh
npm install @priena/grid
```

| File | What it has |
| --- | --- |
| [`src/main.js`](src/main.js) | the grid and the theme switch |
| [`index.html`](index.html) | the page, with the theme buttons |
| [`src/sheets.js`](src/sheets.js) | the two sheets: columns, types, formats, a validation rule |
| [`src/shipments.js`](src/shipments.js), [`src/customers.js`](src/customers.js) | the sample rows |
| [`src/styles.css`](src/styles.css) | the theme: Priena's colors and font |

Every option: [@priena/grid on npm](https://www.npmjs.com/package/@priena/grid).
