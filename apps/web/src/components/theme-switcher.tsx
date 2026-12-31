import { useTheme } from "@/providers/theme-provider";

export function ThemeSwitcher() {
  const { setTheme } = useTheme();

  return (
    <div>
      Theme: <button onClick={() => setTheme("light")}>Light</button> /{" "}
      <button onClick={() => setTheme("dark")}>Dark</button>
    </div>
  );
}
