import { Link } from "@tanstack/react-router";
import { Clock, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? window.location.hostname
      : "trubondcleaningbrisbane.com";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer
      style={{ backgroundColor: "oklch(0.15 0.08 258)" }}
      className="text-white"
    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/assets/generated/logo-transparent.dim_300x300.png"
                alt="Tru Best Bond Cleaning Brisbane logo"
                className="h-10 w-10 rounded-full object-cover"
              />
              <div>
                <span className="font-display text-white font-bold text-sm block">
                  Tru Best Bond Cleaning
                </span>
                <span className="font-body text-white/60 text-xs">
                  Brisbane, QLD
                </span>
              </div>
            </div>
            <p className="font-body text-white/70 text-sm leading-relaxed">
              Brisbane's most trusted bond cleaning service. We help tenants get
              their full bond back — guaranteed.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-white font-bold text-base mb-4">
              Our Services
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/bond-cleaning", label: "Bond Cleaning" },
                {
                  href: "/end-of-lease-cleaning",
                  label: "End of Lease Cleaning",
                },
                { href: "/carpet-cleaning", label: "Carpet Cleaning" },
                { href: "/oven-cleaning", label: "Oven Cleaning" },
                { href: "/window-cleaning", label: "Window Cleaning" },
              ].map((s) => (
                <li key={s.href}>
                  <Link
                    to={s.href}
                    className="font-body text-white/70 hover:text-white text-sm transition-colors"
                    data-ocid="nav.link"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-white font-bold text-base mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/contact", label: "Get a Free Quote" },
                { href: "/#faq", label: "FAQ" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className="font-body text-white/70 hover:text-white text-sm transition-colors"
                    data-ocid="nav.link"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-white font-bold text-base mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone
                  className="h-4 w-4 mt-0.5 shrink-0"
                  style={{ color: "oklch(0.72 0.17 148)" }}
                />
                <a
                  href="tel:0488841883"
                  className="font-body text-white/70 hover:text-white text-sm transition-colors"
                >
                  0488 841 883
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin
                  className="h-4 w-4 mt-0.5 shrink-0"
                  style={{ color: "oklch(0.72 0.17 148)" }}
                />
                <span className="font-body text-white/70 text-sm">
                  Brisbane, QLD, Australia
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Clock
                  className="h-4 w-4 mt-0.5 shrink-0"
                  style={{ color: "oklch(0.72 0.17 148)" }}
                />
                <span className="font-body text-white/70 text-sm">
                  Mon–Sat: 7am – 6pm
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="font-body text-white/50 text-sm">
            © {year} Tru Best Bond Cleaning Brisbane. All rights reserved. |
            ABN: 12 345 678 901
          </p>
          <p className="font-body text-white/40 text-xs">
            Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/60 transition-colors underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
