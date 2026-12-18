# Priena in Angular

A workbook of two sheets, 1,000 sample shipments and their customers, with a light and a dark theme switched from the header.

## Run it

```sh
npm install
npm run dev
```

Then open http://localhost:4200.

## Add Priena to your own app

```sh
npm install @priena/angular @priena/grid
```

| File | What it has |
| --- | --- |
| [`src/app/app.ts`](src/app/app.ts) | the grid and what it is given |
| [`src/app/header.ts`](src/app/header.ts) | the theme buttons |
| [`src/app/sheets.ts`](src/app/sheets.ts) | the two sheets: columns, types, formats, a validation rule |
| [`src/app/shipments.ts`](src/app/shipments.ts), [`src/app/customers.ts`](src/app/customers.ts) | the sample rows |
| [`src/styles.css`](src/styles.css) | the theme: Priena's colors and font |

Every option: [@priena/angular on npm](https://www.npmjs.com/package/@priena/angular).
