import { createWorkbook } from "@priena/grid";

const workbook = createWorkbook({
  defaultRows: [
    { city: "Tbilisi", population: 1_200_000 },
    { city: "Lisbon", population: 545_000 },
  ],
});

const answer = workbook.execute({
  type: "setValues",
  rows: { type: "span", order: "view", start: 0, end: 1 },
  columns: ["population"],
  values: { type: "constant", value: 1_250_000 },
});
if (answer.type === "started") await answer.result;
console.log("Changed:", workbook.getRows());

workbook.undo();
console.log("Undone:", workbook.getRows());

workbook.destroy();
