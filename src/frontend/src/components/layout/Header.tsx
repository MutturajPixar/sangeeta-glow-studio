import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, Sparkles, X } from "lucide-react";
import { useState } from "react";

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Book Now", href: "/book" },
  { label: "My Appointments", href: "/appointments", requiresAuth: true },
  { label: "Admin", href: "/admin", requiresAuth: true, requiresAdmin: true },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, isAdmin, login, logout, isLoading } = useAuth();
  const location = useLocation();

  const visibleNavItems = navItems.filter((item) => {
    if (item.requiresAdmin && !isAdmin) return false;
    if (item.requiresAuth && !isAuthenticated) return false;
    return true;
  });

  const isActive = (href: string) =>
    href === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-elegant">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 group"
          data-ocid="header.home_link"
        >
          <img
            src="/assets/generated/studio-logo.dim_200x200.png"
            alt="Sangeeta Glow Studio"
            className="size-9 rounded-full object-cover"
          />
          <div className="hidden sm:block">
            <div className="font-display text-base font-semibold text-foreground leading-tight group-hover:text-primary transition-colors duration-200">
              Sangeeta Glow Studio
            </div>
            <div className="text-[10px] text-muted-foreground tracking-widest uppercase font-body">
              Enhancing Beauty. Empowering You.
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {visibleNavItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "px-4 py-2 rounded-md text-sm font-body transition-smooth",
                isActive(item.href)
                  ? "text-primary font-medium bg-primary/8"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
              )}
              data-ocid={`header.nav.${item.label.toLowerCase().replace(/ /g, "_")}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Auth Button */}
        <div className="hidden md:flex items-center gap-2">
          {isAuthenticated ? (
            <Button
              variant="outline"
              size="sm"
              onClick={logout}
              data-ocid="header.logout_button"
              className="font-body"
            >
              Sign Out
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={login}
              disabled={isLoading}
              data-ocid="header.login_button"
              className="font-body"
            >
              <Sparkles className="size-3.5" />
              {isLoading ? "Signing in…" : "Sign In"}
            </Button>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden flex items-center justify-center size-9 rounded-md hover:bg-muted/60 transition-smooth"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          data-ocid="header.menu_toggle"
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden bg-card border-t border-border px-4 py-3 flex flex-col gap-1"
          data-ocid="header.mobile_menu"
        >
          {visibleNavItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "px-4 py-3 rounded-md text-sm font-body transition-smooth block",
                isActive(item.href)
                  ? "text-primary font-medium bg-primary/8"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
              )}
              onClick={() => setMenuOpen(false)}
              data-ocid={`header.mobile_nav.${item.label.toLowerCase().replace(/ /g, "_")}`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-border mt-1">
            {isAuthenticated ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  logout();
                  setMenuOpen(false);
                }}
                className="w-full font-body"
                data-ocid="header.mobile_logout_button"
              >
                Sign Out
              </Button>
            ) : (
              <Button
                size="sm"
                onClick={() => {
                  login();
                  setMenuOpen(false);
                }}
                disabled={isLoading}
                className="w-full font-body"
                data-ocid="header.mobile_login_button"
              >
                <Sparkles className="size-3.5" />
                {isLoading ? "Signing in…" : "Sign In"}
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
