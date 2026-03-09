import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { CheckCircle } from "lucide-react";
import { useMetaTags } from "../hooks/useMetaTags";

const included = [
  "All rooms vacuumed and mopped",
  "All surfaces wiped down and sanitised",
  "Kitchen deep clean — oven, rangehood, cupboards",
  "Bathroom and toilet deep clean",
  "Window cleaning inside and out",
  "Skirting boards, light switches, power points wiped",
  "Cobwebs removed from all rooms",
  "Outdoor areas swept and cleaned",
];

export default function EndOfLeasePage() {
  useMetaTags({
    title: "End of Lease Cleaning Brisbane | Tru Best Bond Cleaning",
    description:
      "Professional end of lease cleaning in Brisbane. Move out stress-free with our thorough end of tenancy cleaning service. Fixed price, bond back guarantee. Call 0488841883.",
    ogImage: "/assets/generated/service-end-of-lease.dim_800x500.jpg",
    canonical: "https://trubondcleaningbrisbane.com/end-of-lease-cleaning",
  });

  return (
    <div>
      <section
        className="py-16"
        style={{ backgroundColor: "oklch(0.22 0.1 255)" }}
      >
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="font-display text-white text-4xl md:text-5xl font-bold mb-4 text-balance">
            End of Lease Cleaning Brisbane
          </h1>
          <p className="font-body text-white/80 text-lg mb-6">
            Move out of your rental without the stress. We do a complete end of
            tenancy clean that satisfies even the fussiest landlords.
          </p>
          <Link to="/contact">
            <Button
              size="lg"
              style={{
                backgroundColor: "oklch(0.72 0.17 148)",
                color: "oklch(0.15 0.05 255)",
              }}
              className="font-body font-bold"
              data-ocid="eol.primary_button"
            >
              Get a Free Quote
            </Button>
          </Link>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="prose prose-sm max-w-none">
              <h2
                className="font-display text-2xl font-bold mb-4"
                style={{ color: "oklch(0.22 0.1 255)" }}
              >
                What Is End of Lease Cleaning?
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                End of lease cleaning (sometimes called end of tenancy cleaning)
                is the big, thorough clean you do when your rental agreement
                ends and you need to move out. It's not like your regular weekly
                clean — it's much more detailed. You need to clean every part of
                the property, including things you might not clean very often,
                like inside the oven, behind the fridge, and inside all the
                cupboards.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                In Brisbane, property managers conduct a detailed final
                inspection to compare the state of the property to the ingoing
                condition report you signed when you first moved in. If the
                property isn't clean enough, they can charge your bond to pay
                for professional cleaning. That's why getting a professional end
                of lease clean is so important.
              </p>
              <h2
                className="font-display text-2xl font-bold mb-4 mt-6"
                style={{ color: "oklch(0.22 0.1 255)" }}
              >
                Our End of Lease Cleaning Process
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                When our team arrives at your property, we follow a systematic
                room-by-room process. We start at the top (ceilings, fans, light
                fittings) and work our way down to the floors. This means dust
                and dirt always falls to a surface we haven't cleaned yet —
                giving you a perfectly clean result every time.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Our cleaners pay special attention to the areas that property
                managers always check: the oven and stovetop, bathroom grout and
                shower screens, window tracks and sills, and the insides of all
                cupboards and wardrobes. We use commercial-grade degreasers,
                scale removers, and sanitisers to tackle stubborn buildup.
              </p>
              <h2
                className="font-display text-2xl font-bold mb-4 mt-6"
                style={{ color: "oklch(0.22 0.1 255)" }}
              >
                Why Choose Tru Best for End of Lease Cleaning?
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                We've been doing end of lease cleans across Brisbane for years,
                and we know what every property manager wants to see. We offer
                fixed pricing, so you know exactly what your clean will cost
                before we start. And because we stand behind our work, we back
                every clean with a 100% bond back guarantee.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed">
                If your property manager finds an issue within 72 hours of your
                inspection, we'll come back and fix it for free. We're available
                7 days a week and we can often do same-day bookings for
                last-minute move-outs. Don't risk losing thousands of dollars
                from your bond — let the professionals handle it. Call us on
                0488 841 883 today.
              </p>
            </div>
            <div>
              <img
                src="/assets/generated/service-end-of-lease.dim_800x500.jpg"
                alt="End of lease cleaning Brisbane by Tru Best Bond Cleaning - professional end of tenancy clean"
                className="rounded-2xl w-full object-cover shadow-card mb-6"
              />
              <div className="bg-secondary/40 rounded-xl p-6">
                <h3
                  className="font-display font-bold text-lg mb-4"
                  style={{ color: "oklch(0.22 0.1 255)" }}
                >
                  What's Included
                </h3>
                <ul className="space-y-2">
                  {included.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle
                        className="h-4 w-4 shrink-0 mt-0.5"
                        style={{ color: "oklch(0.55 0.15 148)" }}
                      />
                      <span className="font-body text-sm text-muted-foreground">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
