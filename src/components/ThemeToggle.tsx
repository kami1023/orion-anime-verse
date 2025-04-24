
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";

export const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    // Check for user preference in localStorage
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      setTheme("light");
      document.documentElement.classList.add("light");
    } else {
      setTheme("dark");
      document.documentElement.classList.remove("light");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    
    if (newTheme === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  };

  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-anime-text-secondary">Theme</span>
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleTheme}
        className="hover:bg-anime-primary/10"
      >
        {theme === "dark" ? (
          <Moon className="h-5 w-5 text-anime-text-secondary" />
        ) : (
          <Sun className="h-5 w-5 text-anime-primary" />
        )}
      </Button>
    </div>
  );
};
