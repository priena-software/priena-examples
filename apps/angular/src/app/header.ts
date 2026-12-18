import { Component, model } from "@angular/core";

export type Theme = "light" | "dark";

@Component({
  selector: "app-header",
  template: `
    <header class="header">
      <span class="logo" role="img" aria-label="Priena"></span>
      <span class="framework">Angular</span>
      <div class="switch" role="group" aria-label="Theme">
        @for (choice of themes; track choice.id) {
          <button
            type="button"
            [attr.aria-pressed]="theme() === choice.id"
            (click)="theme.set(choice.id)"
          >
            {{ choice.label }}
          </button>
        }
      </div>
    </header>
  `,
})
export class Header {
  readonly theme = model.required<Theme>();

  readonly themes = [
    { id: "light", label: "Light" },
    { id: "dark", label: "Dark" },
  ] as const;
}
