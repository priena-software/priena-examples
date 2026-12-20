import { type DataChange, PrienaGrid } from "@priena/react";
import { useState } from "react";

type City = { city: string; population: number };

const cities: readonly City[] = [
  { city: "Tbilisi", population: 1_200_000 },
  { city: "Lisbon", population: 545_000 },
  { city: "Oslo", population: 709_000 },
];

const applyChange = (rows: readonly City[], change: DataChange<City>) => {
  const next = [...rows];
  for (const operation of change.operations) {
    if (operation.type !== "cells") continue;
    for (const { index, columnId, value } of operation) {
      if (index === undefined) continue;
      next[index] = { ...next[index]!, [columnId]: value };
    }
  }
  return next;
};

export const App = () => {
  const [rows, setRows] = useState(cities);

  return (
    <div style={{ height: 400 }}>
      <PrienaGrid
        rows={rows}
        onDataChange={(change) =>
          setRows((current) => applyChange(current, change))
        }
      />
    </div>
  );
};
