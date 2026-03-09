import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { useMetaTags } from "../hooks/useMetaTags";

export default function CarpetCleaningPage() {
  useMetaTags({
    title: "Carpet Cleaning Brisbane | Steam Clean & Stain Removal — Tru Best",
    description:
      "Professional carpet steam cleaning Brisbane. We remove stains, odours, and allergens. Perfect for bond cleans and end of lease. Fixed price, fast results. Call 0488841883.",
    ogImage: "/assets/generated/service-carpet-cleaning.dim_800x500.jpg",
    canonical: "https://trubondcleaningbrisbane.com/carpet-cleaning",
  });

  return (
    <div>
      <section
        className="py-16"
        style={{ backgroundColor: "oklch(0.22 0.1 255)" }}
      >
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="font-display text-white text-4xl md:text-5xl font-bold mb-4 text-balance">
            Carpet Cleaning Brisbane — Steam Clean, Stain Removal & Deodorising
          </h1>
          <p className="font-body text-white/80 text-lg mb-6">
            Make your carpets look and smell like new. Our professional steam
            cleaning removes deep-set dirt, tough stains, and unpleasant odours.
          </p>
          <Link to="/contact">
            <Button
              size="lg"
              style={{
                backgroundColor: "oklch(0.72 0.17 148)",
                color: "oklch(0.15 0.05 255)",
              }}
              className="font-body font-bold"
              data-ocid="carpet.primary_button"
            >
              Book Carpet Cleaning
            </Button>
          </Link>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <img
                src="/assets/generated/service-carpet-cleaning.dim_800x500.jpg"
                alt="Professional carpet steam cleaning Brisbane - Tru Best Bond Cleaning removes stains and odours"
                className="rounded-2xl w-full object-cover shadow-card"
              />
            </div>
            <div className="prose prose-sm max-w-none">
              <h2
                className="font-display text-2xl font-bold mb-4"
                style={{ color: "oklch(0.22 0.1 255)" }}
              >
                Professional Carpet Steam Cleaning in Brisbane
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Carpets are one of the first things a real estate agent checks
                during a bond inspection. If your carpets are stained, flat, or
                smell musty, you risk losing part of your bond. Our professional
                carpet steam cleaning service tackles even the most stubborn
                stains and leaves your carpets fresh, bright, and soft.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                We use truck-mounted and portable hot water extraction machines
                — the same equipment used by professional carpet cleaning
                companies across Australia. This method injects hot water deep
                into the carpet fibres, loosening dirt, dust, allergens, pet
                dander, and stains. The powerful vacuum then extracts all the
                water and dissolved dirt, leaving your carpets clean and almost
                dry within a few hours.
              </p>
              <h2
                className="font-display text-2xl font-bold mb-4 mt-6"
                style={{ color: "oklch(0.22 0.1 255)" }}
              >
                Stain Removal — No Stain Too Tough
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Red wine, pet urine, coffee, mud, food spills — we've tackled
                them all. Our pre-treatment process targets stains with
                specialised spotting agents before steam cleaning begins. For
                stubborn stains, we use enzyme-based cleaners that break down
                organic matter at a molecular level, giving you the best
                possible result.
              </p>
              <h2
                className="font-display text-2xl font-bold mb-4 mt-6"
                style={{ color: "oklch(0.22 0.1 255)" }}
              >
                Deodorising for a Fresh, Clean Home
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Carpets absorb odours over time — cooking smells, pet odours,
                cigarette smoke, and musty dampness. Our deodorising treatment
                neutralises these smells at the source rather than just covering
                them up. After our steam clean and deodorise treatment, your
                home will smell clean and fresh.
              </p>
              <h2
                className="font-display text-2xl font-bold mb-4 mt-6"
                style={{ color: "oklch(0.22 0.1 255)" }}
              >
                Carpet Cleaning for Bond Cleans
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed">
                Many property managers in Brisbane require a professional carpet
                steam cleaning receipt as part of the bond return process. We
                provide a detailed invoice for every clean, which you can
                present to your agent as evidence. We can combine carpet
                cleaning with our full bond clean package for a seamless,
                stress-free moving experience. Call us on 0488 841 883 for a
                free quote.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
