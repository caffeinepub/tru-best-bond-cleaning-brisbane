import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { useMetaTags } from "../hooks/useMetaTags";

export default function OvenCleaningPage() {
  useMetaTags({
    title:
      "Oven Cleaning Brisbane | Deep Clean for Bond & End of Lease — Tru Best",
    description:
      "Professional deep oven cleaning Brisbane. We remove all grease, carbon buildup, and grime. Essential for bond cleans. Fixed price, guaranteed results. Call 0488841883.",
    ogImage: "/assets/generated/service-oven-cleaning.dim_800x500.jpg",
    canonical: "https://trubondcleaningbrisbane.com/oven-cleaning",
  });

  return (
    <div>
      <section
        className="py-16"
        style={{ backgroundColor: "oklch(0.22 0.1 255)" }}
      >
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="font-display text-white text-4xl md:text-5xl font-bold mb-4 text-balance">
            Oven Cleaning Brisbane — Deep Clean for Bond & End of Lease
          </h1>
          <p className="font-body text-white/80 text-lg mb-6">
            The oven is the most checked item on every bond inspection list. We
            make yours sparkle inside and out — grease gone, grime gone,
            guaranteed.
          </p>
          <Link to="/contact">
            <Button
              size="lg"
              style={{
                backgroundColor: "oklch(0.72 0.17 148)",
                color: "oklch(0.15 0.05 255)",
              }}
              className="font-body font-bold"
              data-ocid="oven.primary_button"
            >
              Book Oven Cleaning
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
                Why Oven Cleaning Matters for Your Bond
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                If there's one thing that causes bond disputes in Brisbane, it's
                the oven. Property managers always check it — and they check it
                thoroughly. A greasy, burnt oven can result in a deduction from
                your bond, even if the rest of your home is spotless. Don't let
                a dirty oven cost you hundreds of dollars.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Our professional oven cleaning team uses commercial-grade,
                biodegradable degreasers that break down years of baked-on
                grease and carbon buildup without damaging your oven's surfaces.
                We disassemble the oven door, shelves, trays, and burner grates
                for a thorough clean — not just a wipe on the outside.
              </p>
              <h2
                className="font-display text-2xl font-bold mb-4 mt-6"
                style={{ color: "oklch(0.22 0.1 255)" }}
              >
                What Our Oven Clean Includes
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Our deep oven clean covers the entire cooking area:\n\n• Oven
                interior — all surfaces, walls, floor, and ceiling of the oven
                cavity\n• Oven door — inside glass, door seals, and external
                surface\n• Grill element — cleaned and checked\n• Oven shelves
                and trays — soaked and scrubbed\n• Stovetop — all burners,
                rings, cast iron grates, and burner caps\n• Drip trays —
                removed, soaked, and scrubbed\n• Rangehood and filter —
                degreased inside and out\n• Splashback — wiped and degreased
              </p>
              <h2
                className="font-display text-2xl font-bold mb-4 mt-6"
                style={{ color: "oklch(0.22 0.1 255)" }}
              >
                Our Oven Cleaning Method
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                We use a multi-step cleaning process to get your oven sparkling
                clean. First, we apply our professional degreaser to all
                surfaces and let it soak to loosen baked-on residue. Then we use
                specialised scrubbing tools to safely remove all the softened
                grease and carbon. Finally, we wipe everything down, rinse
                thoroughly, and reassemble the oven.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed">
                The whole process takes between one and two hours, depending on
                the size and condition of your oven. We include oven cleaning in
                all our full bond clean packages, or you can book it as a
                standalone service. Our fixed pricing means no surprises. Call
                us on 0488 841 883 or get a free quote online.
              </p>
            </div>
            <div>
              <img
                src="/assets/generated/service-oven-cleaning.dim_800x500.jpg"
                alt="Professional oven cleaning Brisbane bond clean - Tru Best Bond Cleaning deep clean service"
                className="rounded-2xl w-full object-cover shadow-card"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
