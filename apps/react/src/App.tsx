import { PrienaGrid } from "@priena/react";
import { useLayoutEffect, useState } from "react";
import { Header, type Theme } from "./Header";
import { SHEET_ACTIONS, SHEETS } from "./sheets";

export const App = () => {
  const [theme, setTheme] = useState<Theme>("light");

  // The grid watches `data-theme` and repaints by itself.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <>
      <Header theme={theme} onThemeChange={setTheme} />
      <main className="sheet">
        <PrienaGrid
          defaultSheets={SHEETS}
          sheetActions={SHEET_ACTIONS}
          toolbar={true}
        />
      </main>
    </>
  );
};
