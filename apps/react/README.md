# Priena in React

One app with a page for each scenario. The code of a scenario is in `src/<Scenario>/`, and no scenario imports from another.

| Scenario | Page | What it shows |
| --- | --- | --- |
| [`Workbook`](src/Workbook) | http://localhost:5173/ | A workbook of two sheets with a toolbar and a light and a dark theme. The grid keeps the rows. |
| [`Controlled`](src/Controlled) | http://localhost:5173/controlled | A grid whose rows your app keeps in React state. |

## Run the example

```sh
npm install
npm run dev
```

## Add Priena to your own app

```sh
npm install @priena/react @priena/grid
```

| File | What it has |
| --- | --- |
| [`src/main.tsx`](src/main.tsx) | the import of Priena's stylesheet and the page of each scenario |
| [`src/styles.css`](src/styles.css) | the theme: Priena's colors and font |

Every option: [All options](https://docs.priena.io/react/api/options/).
