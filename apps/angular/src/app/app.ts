import { Component, effect, signal } from "@angular/core";
import { PrienaGrid } from "@priena/angular";
import { Header, type Theme } from "./header";
import { SHEET_ACTIONS, SHEETS } from "./sheets";

@Component({
  selector: "app-root",
  imports: [Header, PrienaGrid],
  template: `
    <app-header [(theme)]="theme" />
    <main class="sheet">
      <priena-grid
        [defaultSheets]="sheets"
        [sheetActions]="sheetActions"
        [toolbar]="true"
      />
    </main>
  `,
})
export class App {
  readonly theme = signal<Theme>("light");
  readonly sheets = SHEETS;
  readonly sheetActions = SHEET_ACTIONS;

  constructor() {
    // The grid watches `data-theme` and repaints by itself.
    effect(() => {
      document.documentElement.dataset["theme"] = this.theme();
    });
  }
}
