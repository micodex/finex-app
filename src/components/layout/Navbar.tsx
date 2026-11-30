import { Moon } from "lucide-react";
import { SidebarTrigger } from "../ui/sidebar";

export default function Navbar() {
  return (
    <header className="sticky z-20 top-0 flex h-14 items-center border-b px-4 bg-background/80 backdrop-blur-sm">
      <SidebarTrigger />

      <div className="h-5 mx-2 w-px bg-border" aria-hidden="true" />
      <div className="flex justify-between w-full">
        <p className="truncate text-sm">فینکس</p>
        <Moon size={16} />
      </div>
    </header>
  );
}
