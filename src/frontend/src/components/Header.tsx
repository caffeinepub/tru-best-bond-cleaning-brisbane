import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/bond-cleaning", label: "Bond Cleaning" },
  { href: "/end-of-lease-cleaning", label: "End of Lease" },
  { href: "/carpet-cleaning", label: "Carpet Cleaning" },
  { href: "/oven-cleaning", label: "Oven Cleaning" },
  { href: "/window-cleaning", label: "Window Cleaning" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 bg-primary shadow-lg"
      style={{ backgroundColor: "oklch(0.22 0.1 255)" }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2" data-ocid="nav.link">
            <img
              src="/assets/generated/logo-transparent.dim_300x300.png"
              alt="Tru Best Bond Cleaning Brisbane logo"
              className="h-10 w-10 rounded-full object-cover"
            />
            <div>
              <span className="font-display text-white font-bold text-sm leading-none block">
                Tru Best
              </span>
              <span
                className="font-display text-white font-bold text-xs leading-none"
                style={{ color: "oklch(0.72 0.17 148)" }}
              >
                Bond Cleaning Brisbane
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-white/90 hover:text-white font-body text-sm px-3 py-2 rounded-md hover:bg-white/10 transition-colors"
                data-ocid="nav.link"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:0488841883"
              className="flex items-center gap-2 text-white font-body text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <Phone
                className="h-4 w-4"
                style={{ color: "oklch(0.72 0.17 148)" }}
              />
              0488 841 883
            </a>
            <Link to="/contact">
              <Button
                size="sm"
                className="font-body font-semibold text-sm"
                style={{
                  backgroundColor: "oklch(0.72 0.17 148)",
                  color: "oklch(0.15 0.05 255)",
                }}
                data-ocid="nav.primary_button"
              >
                Get a Free Quote
              </Button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div
          className="lg:hidden border-t border-white/20"
          style={{ backgroundColor: "oklch(0.18 0.1 255)" }}
        >
          <div className="container mx-auto px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-white/90 hover:text-white font-body text-sm px-3 py-2 rounded-md hover:bg-white/10 transition-colors"
                onClick={() => setMobileOpen(false)}
                data-ocid="nav.link"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:0488841883"
              className="flex items-center gap-2 text-white font-body text-sm font-semibold px-3 py-2"
            >
              <Phone
                className="h-4 w-4"
                style={{ color: "oklch(0.72 0.17 148)" }}
              />
              0488 841 883
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
