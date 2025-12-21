import { Button } from "./ui/button";
import { useTheme } from "../theme/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleTheme}
    >
      {theme === "dark" ? "Light" : "Dark"}
    </Button>
  );
}
