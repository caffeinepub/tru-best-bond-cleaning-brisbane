import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { useMetaTags } from "../hooks/useMetaTags";

export default function WindowCleaningPage() {
  useMetaTags({
    title: "Window Cleaning Brisbane | Streak-Free Inside & Out — Tru Best",
    description:
      "Professional window cleaning Brisbane for bond cleans and end of lease. Streak-free results inside and out. Frames, tracks, and sills included. Call 0488841883.",
    ogImage: "/assets/generated/service-window-cleaning.dim_800x500.jpg",
    canonical: "https://trubondcleaningbrisbane.com/window-cleaning",
  });

  return (
    <div>
      <section
        className="py-16"
        style={{ backgroundColor: "oklch(0.22 0.1 255)" }}
      >
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="font-display text-white text-4xl md:text-5xl font-bold mb-4 text-balance">
            Window Cleaning Brisbane — Streak-Free, Inside & Out
          </h1>
          <p className="font-body text-white/80 text-lg mb-6">
            Crystal-clear windows make your home look its best and satisfy your
            property manager's inspection checklist. We clean every pane, frame,
            and track.
          </p>
          <Link to="/contact">
            <Button
              size="lg"
              style={{
                backgroundColor: "oklch(0.72 0.17 148)",
                color: "oklch(0.15 0.05 255)",
              }}
              className="font-body font-bold"
              data-ocid="window.primary_button"
            >
              Book Window Cleaning
            </Button>
          </Link>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <img
                src="/assets/generated/service-window-cleaning.dim_800x500.jpg"
                alt="Streak-free window cleaning Brisbane bond clean - Tru Best Bond Cleaning professional service"
                className="rounded-2xl w-full object-cover shadow-card"
              />
            </div>
            <div className="prose prose-sm max-w-none">
              <h2
                className="font-display text-2xl font-bold mb-4"
                style={{ color: "oklch(0.22 0.1 255)" }}
              >
                Professional Window Cleaning for Bond Inspections
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Dirty windows are one of the most common reasons property
                managers flag issues during bond inspections. Streaks, smudges,
                dust, and grime on windows are very visible — especially in
                bright sunlight. Our professional window cleaning service
                delivers streak-free, crystal-clear results that make your home
                look its absolute best.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                We clean both the interior and exterior of all windows — a
                crucial detail that many DIY cleaners miss. We also clean window
                frames, sills, and tracks, which collect a surprising amount of
                dirt, dead insects, and mould. A complete window clean covers
                every part of the window assembly.
              </p>
              <h2
                className="font-display text-2xl font-bold mb-4 mt-6"
                style={{ color: "oklch(0.22 0.1 255)" }}
              >
                Our Window Cleaning Method
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                We use a pure water fed pole system for exterior windows (up to
                three storeys), which uses deionised water to leave zero residue
                and perfectly streak-free glass. For interior windows, we use
                professional squeegees and lint-free microfibre cloths with our
                own eco-friendly glass cleaning solution.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                Our cleaners are trained to work quickly and efficiently without
                leaving any mess. We protect your floors and furniture from
                water drips and always leave the work area clean and tidy when
                we're done.
              </p>
              <h2
                className="font-display text-2xl font-bold mb-4 mt-6"
                style={{ color: "oklch(0.22 0.1 255)" }}
              >
                Window Cleaning as Part of Your Bond Clean
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed">
                Window cleaning is included as a standard part of all our full
                bond clean packages. You can also book it as a standalone
                service for your home or commercial property. We clean windows
                for residential properties of all sizes across Brisbane — from
                one-bedroom units to large family homes. Get a free quote today
                by calling 0488 841 883 or filling in our online form.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
