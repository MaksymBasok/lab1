import { Link, NavLink } from "react-router-dom";
import { buttonVariants } from "./ui/button";
import ThemeToggle from "./ThemeToggle";
import { cn } from "@/lib/utils";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    buttonVariants({
      variant: isActive ? "secondary" : "ghost",
      size: "sm",
    }),
    "font-medium"
  );

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b bg-background/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-lg font-semibold tracking-tight">
          Student Portfolio
        </Link>

        <div className="flex items-center gap-2">
          <NavLink to="/personal" className={navLinkClass}>
            Personal
          </NavLink>
          <NavLink to="/lab1" className={navLinkClass}>
            Lab1
          </NavLink>
          <NavLink to="/lab2" className={navLinkClass}>
            Lab2
          </NavLink>
          <NavLink to="/todo-list" className={navLinkClass}>
            Todo
          </NavLink>

          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
