# Priena workbook in React

A workbook of two sheets: 1,000 sample shipments and their customers. The user switches between a light and a dark theme in the header.

The grid keeps the rows. [`sheets.ts`](sheets.ts) passes them as `defaultRows`, and `onDataChange` reports each change that the grid made.

You run `npm run dev` in [`apps/react`](../..) and open http://localhost:5173/.

| File | What it has |
| --- | --- |
| [`App.tsx`](App.tsx) | the grid and its props |
| [`Header.tsx`](Header.tsx) | the theme buttons |
| [`sheets.ts`](sheets.ts) | the two sheets: columns, types, formats, a validation rule |
| [`shipments.ts`](shipments.ts), [`customers.ts`](customers.ts) | the sample rows |
