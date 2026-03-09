import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { CheckCircle } from "lucide-react";
import { useMetaTags } from "../hooks/useMetaTags";

const checklist = [
  "All bedrooms — walls, ceilings, light fittings, ceiling fans, wardrobes inside and out",
  "Kitchen — oven, stovetop, rangehood, benchtops, splashback, cupboards inside and out, sink",
  "Bathrooms — shower screens, tiles, grout, toilet, basin, mirrors, exhaust fans",
  "Laundry — washing machine tub, dryer, shelves, sink, tap fittings",
  "Living and dining areas — floors, skirting boards, window sills, blinds, light switches",
  "Windows — interior and exterior glass, frames, and tracks",
  "Carpets — vacuum and spot clean (steam cleaning available as an add-on)",
  "Outdoor areas — balconies, patios, garages, stairs",
  "All rubbish removed from the property",
  "Touch-up cleaning if required before final inspection",
];

export default function BondCleaningPage() {
  useMetaTags({
    title: "Bond Cleaning Brisbane | Tru Best Bond Cleaning — 100% Bond Back",
    description:
      "Professional bond cleaning Brisbane. Get your full bond back with our thorough, REIQ-approved bond clean service. Fixed pricing, satisfaction guaranteed. Call 0488841883.",
    ogImage: "/assets/generated/hero-bond-cleaning.dim_1200x600.jpg",
    canonical: "https://trubondcleaningbrisbane.com/bond-cleaning",
  });

  return (
    <div>
      {/* Hero */}
      <section
        className="py-16"
        style={{ backgroundColor: "oklch(0.22 0.1 255)" }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <div
              className="inline-block px-3 py-1 rounded-full text-xs font-body font-semibold mb-4"
              style={{
                backgroundColor: "oklch(0.72 0.17 148 / 0.2)",
                color: "oklch(0.85 0.15 148)",
              }}
            >
              Brisbane Bond Cleaning Specialists
            </div>
            <h1 className="font-display text-white text-4xl md:text-5xl font-bold mb-4 text-balance">
              Bond Cleaning Brisbane — Get Your Full Bond Back
            </h1>
            <p className="font-body text-white/80 text-lg mb-6">
              Move out with confidence. Our professional bond cleaning service
              in Brisbane is designed to meet every real estate agent's
              standards — or we come back and fix it for free.
            </p>
            <Link to="/contact">
              <Button
                size="lg"
                style={{
                  backgroundColor: "oklch(0.72 0.17 148)",
                  color: "oklch(0.15 0.05 255)",
                }}
                className="font-body font-bold"
                data-ocid="bond.primary_button"
              >
                Get a Free Quote
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <img
                src="/assets/generated/hero-bond-cleaning.dim_1200x600.jpg"
                alt="Professional bond cleaning Brisbane - sparkling clean home interior by Tru Best Bond Cleaning"
                className="rounded-2xl w-full object-cover shadow-card"
                style={{ maxHeight: "400px" }}
              />
            </div>
            <div className="prose prose-sm max-w-none">
              <h2
                className="font-display text-2xl font-bold mb-4"
                style={{ color: "oklch(0.22 0.1 255)" }}
              >
                What Is Bond Cleaning in Brisbane?
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Bond cleaning — also called exit cleaning or end of lease
                cleaning — is a detailed, full-property clean that you need to
                do when you move out of a rental home. In Queensland, the law
                says you must return the property in the same clean condition as
                when you first moved in. If you don't, your landlord can keep
                part or all of your bond to pay for cleaning.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                At Tru Best Bond Cleaning Brisbane, we take the stress out of
                moving. Our experienced team cleans every single part of your
                home to the exact standard that real estate agents expect. We
                follow the REIQ (Real Estate Institute of Queensland) approved
                cleaning checklist, so nothing gets missed.
              </p>
              <h2
                className="font-display text-2xl font-bold mb-4 mt-6"
                style={{ color: "oklch(0.22 0.1 255)" }}
              >
                What's Included in Our Bond Clean?
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Our bond clean covers every room and every surface in your
                rental property. We don't cut corners. We know that real estate
                agents check everything — from the inside of your oven to the
                tracks on your windows. That's why our cleaners are trained to
                clean the things that most people forget.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                We use professional-grade, eco-friendly cleaning products to cut
                through grease, grime, soap scum, and built-up dirt. We bring
                all our own equipment, so you don't need to supply anything.
                Just let us know the size of your property and we'll do the
                rest.
              </p>
              <h2
                className="font-display text-2xl font-bold mb-4 mt-6"
                style={{ color: "oklch(0.22 0.1 255)" }}
              >
                Our 100% Bond Back Guarantee
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                We're so confident in the quality of our bond cleaning that we
                back every job with a 100% bond back guarantee. If your real
                estate agent or landlord finds anything that doesn't meet their
                standard, call us within 72 hours and we'll return to fix it —
                completely free of charge. No arguments, no excuses. Your bond
                is our responsibility.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed">
                We've helped hundreds of Brisbane tenants — in suburbs from
                Paddington to Capalaba, Chermside to Sunnybank — get their full
                bond back. Our fixed pricing means you know exactly what you'll
                pay before we start. No hidden fees, no surprises. Call us today
                on 0488 841 883 or fill in our online form for a free,
                no-obligation quote.
              </p>
            </div>
          </div>

          {/* Checklist */}
          <div className="mt-12">
            <h2
              className="font-display text-2xl font-bold mb-6 text-center"
              style={{ color: "oklch(0.22 0.1 255)" }}
            >
              Our Bond Cleaning Checklist
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
              {checklist.map((item, i) => (
                <div
                  key={item}
                  className="flex items-start gap-3 p-3 rounded-lg bg-secondary/40"
                  data-ocid={`checklist.item.${i + 1}`}
                >
                  <CheckCircle
                    className="h-5 w-5 shrink-0 mt-0.5"
                    style={{ color: "oklch(0.55 0.15 148)" }}
                  />
                  <span className="font-body text-sm text-muted-foreground">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-10">
            <Link to="/contact">
              <Button
                size="lg"
                style={{
                  backgroundColor: "oklch(0.22 0.1 255)",
                  color: "white",
                }}
                className="font-body font-bold px-8"
                data-ocid="bond.secondary_button"
              >
                Book Your Bond Clean Today
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
