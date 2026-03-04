import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { Crown, LogOut, Menu, ShoppingBag, User, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { currentUser, logout } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate({ to: "/" });
    setMenuOpen(false);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 nav-blur bg-[oklch(var(--emerald-dark)/0.96)] border-b border-[oklch(var(--gold)/0.25)]">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            data-ocid="nav.home_link"
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center shadow-gold">
              <Crown className="w-4 h-4 text-[oklch(var(--emerald-dark))]" />
            </div>
            <span className="font-display text-xl font-bold text-[oklch(var(--gold))] tracking-wider">
              INDIAN PRIDE
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <NavLink href="/" active={isActive("/")} ocid="nav.home_link">
              Home
            </NavLink>
            <NavLink
              href="/product"
              active={isActive("/product")}
              ocid="nav.shop_link"
            >
              Shop
            </NavLink>
            {currentUser ? (
              <>
                <NavLink
                  href="/dashboard"
                  active={isActive("/dashboard")}
                  ocid="nav.dashboard_link"
                >
                  Dashboard
                </NavLink>
                <div className="flex items-center gap-2 ml-4">
                  <div className="text-sm text-[oklch(var(--gold-light))] flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    <span>{currentUser.name.split(" ")[0]}</span>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleLogout}
                    className="text-[oklch(var(--gold)/0.7)] hover:text-[oklch(var(--gold))] hover:bg-[oklch(var(--gold)/0.1)] h-8 px-2"
                  >
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              </>
            ) : (
              <Link to="/login" data-ocid="nav.login_link">
                <Button
                  size="sm"
                  className="ml-2 bg-gold hover:bg-[oklch(var(--gold-dark))] text-[oklch(var(--emerald-dark))] font-semibold"
                >
                  Login
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-[oklch(var(--gold))] p-2"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 pt-2 border-t border-[oklch(var(--gold)/0.15)]">
            <div className="flex flex-col gap-1">
              <MobileNavLink
                href="/"
                onClick={() => setMenuOpen(false)}
                ocid="nav.home_link"
              >
                Home
              </MobileNavLink>
              <MobileNavLink
                href="/product"
                onClick={() => setMenuOpen(false)}
                ocid="nav.shop_link"
              >
                <ShoppingBag className="w-4 h-4" /> Shop
              </MobileNavLink>
              {currentUser ? (
                <>
                  <MobileNavLink
                    href="/dashboard"
                    onClick={() => setMenuOpen(false)}
                    ocid="nav.dashboard_link"
                  >
                    <Crown className="w-4 h-4" /> Dashboard
                  </MobileNavLink>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2.5 text-left text-[oklch(var(--gold)/0.7)] hover:text-[oklch(var(--gold))] text-sm"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </>
              ) : (
                <MobileNavLink
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  ocid="nav.login_link"
                >
                  Login
                </MobileNavLink>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

function NavLink({
  href,
  active,
  ocid,
  children,
}: {
  href: string;
  active: boolean;
  ocid: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      to={href}
      data-ocid={ocid}
      className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
        active
          ? "text-[oklch(var(--gold))] bg-[oklch(var(--gold)/0.1)]"
          : "text-[oklch(var(--gold)/0.7)] hover:text-[oklch(var(--gold))] hover:bg-[oklch(var(--gold)/0.08)]"
      }`}
    >
      {children}
    </Link>
  );
}

function MobileNavLink({
  href,
  onClick,
  ocid,
  children,
}: {
  href: string;
  onClick: () => void;
  ocid: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      to={href}
      data-ocid={ocid}
      onClick={onClick}
      className="flex items-center gap-2 px-4 py-2.5 text-sm text-[oklch(var(--gold)/0.8)] hover:text-[oklch(var(--gold))] hover:bg-[oklch(var(--gold)/0.08)] rounded-md"
    >
      {children}
    </Link>
  );
}
