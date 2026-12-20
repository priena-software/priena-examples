export type Theme = "light" | "dark";

type Props = {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
};

const THEMES = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
] as const;

export const Header = ({ theme, onThemeChange }: Props) => (
  <header className="header">
    <span className="logo" role="img" aria-label="Priena" />
    <span className="framework">React</span>
    <div className="switch" role="group" aria-label="Theme">
      {THEMES.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          aria-pressed={theme === id}
          onClick={() => onThemeChange(id)}
        >
          {label}
        </button>
      ))}
    </div>
  </header>
);
