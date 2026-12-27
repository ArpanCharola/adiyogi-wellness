import { useEffect, useState } from "react";
import { Menu, X, Moon, Sun, LogOut, User } from "lucide-react";
import { useTheme } from "next-themes";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { to: "/chat", label: "Chat" },
  { to: "/assessment", label: "Assessment" },
  { to: "/anxiety-test", label: "Anxiety test" },
  { to: "/worksheets", label: "Worksheets" },
  { to: "/issues", label: "Issues" },
  { to: "/treatments", label: "Treatments" },
  { to: "/about", label: "About" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "border-b-2 py-1 transition-colors hover:text-primary",
      isActive ? "border-marigold font-bold text-foreground" : "border-transparent text-muted-foreground",
    );

  const themeButton = (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Switch light or dark mode"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      {resolvedTheme === "dark" ? <Sun /> : <Moon />}
    </Button>
  );

  const account = isAuthenticated ? (
    <>
      <Button asChild variant="ghost">
        <Link to="/profile">
          <User /> {user?.first_name || user?.username}
        </Link>
      </Button>
      <Button variant="ghost" size="icon" aria-label="Log out" onClick={logout}>
        <LogOut />
      </Button>
    </>
  ) : (
    <>
      <Button asChild variant="ghost">
        <Link to="/login">Log in</Link>
      </Button>
      <Button asChild>
        <Link to="/signup">Sign up</Link>
      </Button>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b bg-card">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 whitespace-nowrap">
          <img src="/assets/images/logoF0.png" alt="" className="h-10 w-10 rounded-full bg-white object-contain" />
          <span className="text-lg font-semibold" style={{ fontFamily: "Literata, Georgia, serif" }}>
            Adiyogi Wellness
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-5 text-sm xl:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-1 xl:flex">
          {account}
          {themeButton}
        </div>

        <div className="flex items-center gap-1 xl:hidden">
          {themeButton}
          <Button
            variant="ghost"
            size="icon"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {open && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t xl:hidden">
          <nav aria-label="Main" className="wrap flex flex-col items-start gap-2 py-4">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
            <div className="mt-2 flex w-full gap-2 border-t pt-4">{account}</div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
