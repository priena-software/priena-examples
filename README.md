# Priena examples

[Priena](https://priena.io/?utm_source=github&utm_medium=readme) is a spreadsheet engine for web apps. You embed it in your app, and your users get the Excel interface they already know. You don't have to build your own table.

<a href="https://priena.io/demo/?utm_source=github&amp;utm_medium=readme">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/priena-dark.png" />
    <img src="docs/priena-light.png" alt="A Priena workbook with sheets of sample shipments and customers" />
  </picture>
</a>

**[Try the demo](https://priena.io/demo/?utm_source=github&utm_medium=readme)** · [Website](https://priena.io/?utm_source=github&utm_medium=readme) · [Pricing](https://priena.io/pricing/?utm_source=github&utm_medium=readme) · [Blog](https://priena.io/blog/?utm_source=github&utm_medium=readme)

Priena suits apps where people work with tables every day, such as finance, operations and catalog tools.

Priena stays fast on large data. It draws only the cells on screen, and it can load rows from your server as users scroll. Rows loaded this way cannot be sorted, filtered or searched in the grid yet.

Your code can run an AI agent's commands in the workbook your users see. Your app's rules allow or refuse each change, and a user can undo it.

Priena works with React, Vue, Angular and plain JavaScript. `@priena/grid` has no dependencies.

## Quick start

```sh
npm install @priena/react @priena/grid
```

```tsx
import { PrienaGrid } from "@priena/react";
import "@priena/grid/styles.css";

const columns = [
  { id: "city", header: "City" },
  { id: "population", header: "Population" },
] as const;

const cities = [
  { city: "Tbilisi", population: 1_200_000 },
  { city: "Lisbon", population: 545_000 },
];

export const Cities = () => (
  <div style={{ height: 400 }}>
    <PrienaGrid
      columns={columns}
      defaultRows={cities}
      onDataChange={(change) => console.log(change)}
    />
  </div>
);
```

## Examples

Each folder is an app of its own. It needs nothing from the others, so you can copy it and start from there.

Four examples show the same workbook, with two sheets, a toolbar and a light and a dark theme:

| Framework | Example | Package |
| --- | --- | --- |
| React | [apps/react](apps/react) | [@priena/react](https://www.npmjs.com/package/@priena/react) |
| Vue | [apps/vue](apps/vue) | [@priena/vue](https://www.npmjs.com/package/@priena/vue) |
| Angular | [apps/angular](apps/angular) | [@priena/angular](https://www.npmjs.com/package/@priena/angular) |
| JavaScript | [apps/vanilla](apps/vanilla) | [@priena/grid](https://www.npmjs.com/package/@priena/grid) |

Two more show one case each, with the fewest options. The controlled grid is a page of the React example:

| Case | Example | Package |
| --- | --- | --- |
| Controlled grid: your app keeps the rows in React state | [apps/react/src/Controlled](apps/react/src/Controlled) | [@priena/react](https://www.npmjs.com/package/@priena/react) |
| Headless workbook: your code changes the data in Node.js, with no grid | [apps/headless](apps/headless) | [@priena/grid](https://www.npmjs.com/package/@priena/grid) |

You run the React example with these commands:

```sh
git clone https://github.com/priena-software/priena-examples.git
cd priena-examples/apps/react
npm install
npm run dev
```

## Questions and bugs

[Open an issue](https://github.com/priena-software/priena-examples/issues/new/choose), about the examples or about Priena itself, or write to [mk@priena.io](mailto:mk@priena.io).

## License

The examples are under the [MIT License](LICENSE). Priena itself is proprietary and free to use in any product, commercial use included: see the [Priena SDK License](https://priena.io/license/?utm_source=github&utm_medium=readme).
