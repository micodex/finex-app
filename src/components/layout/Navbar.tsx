import { Moon, Sun } from "lucide-react";
import { SidebarTrigger } from "../ui/sidebar";
import { useTheme } from "@/contexts/ThemeContext";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky z-20 top-0 flex h-14 items-center border-b px-4 bg-sidebar/70 backdrop-blur-sm">
      <SidebarTrigger />

      <div className="h-5 mx-2 w-px bg-border" aria-hidden="true" />
      <div className="flex justify-between w-full">
        <p className="truncate text-sm">فینکس</p>
        <button
          className="rounded-full p-2 border hover:bg-muted transition-colors"
          onClick={toggleTheme}
        >
          {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
        </button>
      </div>
    </header>
  );
}
