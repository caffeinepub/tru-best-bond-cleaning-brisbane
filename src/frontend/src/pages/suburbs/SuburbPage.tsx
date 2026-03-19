import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { CheckCircle, Shield, Star } from "lucide-react";
import { useMetaTags } from "../../hooks/useMetaTags";

export interface SuburbPageProps {
  suburb: string;
  slug: string;
  postcode: string;
  description: string;
  heroImage: string;
  heroAlt: string;
  secondImage?: string;
  secondAlt?: string;
  paragraphs: string[];
  keyPoints: string[];
  tagline: string;
  testimonial?: { name: string; text: string; stars: number };
}

export default function SuburbPage({
  suburb,
  slug,
  postcode,
  description,
  heroImage,
  heroAlt,
  secondImage,
  secondAlt,
  paragraphs,
  keyPoints,
  tagline,
  testimonial,
}: SuburbPageProps) {
  useMetaTags({
    title: `Bond Cleaning ${suburb} Brisbane | Tru Best Bond Cleaning`,
    description: description.slice(0, 160),
    ogImage: heroImage,
    canonical: `https://trubondcleaningbrisbane.com/bond-cleaning-${slug}`,
    keywords: `bond cleaning ${suburb}, end of lease cleaning ${suburb} Brisbane, exit cleaning ${suburb}, bond clean ${suburb} Brisbane, ${suburb} bond back guarantee`,
  });

  const mid = Math.floor(paragraphs.length / 2);
  const topParas = paragraphs.slice(0, mid);
  const botParas = paragraphs.slice(mid);

  const stats = [
    { value: "10+", label: "Years Experience" },
    { value: "500+", label: "Bond Cleans Done" },
    { value: "100%", label: "Bond Back Guarantee" },
    { value: "⭐ 5-Star", label: "Rated on Google" },
  ];

  return (
    <div>
      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{ minHeight: "400px" }}
      >
        <img
          src={heroImage}
          alt={heroAlt}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient" />
        <div
          className="relative container mx-auto px-4 py-20 flex flex-col justify-center"
          style={{ minHeight: "400px" }}
        >
          <div className="max-w-2xl">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-body font-semibold mb-4"
              style={{
                backgroundColor: "oklch(0.72 0.17 148 / 0.2)",
                color: "oklch(0.85 0.15 148)",
              }}
            >
              Bond Cleaning {suburb} {postcode}
            </div>
            <h1 className="font-display text-white text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4">
              Bond Cleaning {suburb} Brisbane
            </h1>
            <p className="font-body text-white/85 text-lg mb-8">{tagline}</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact">
                <Button
                  size="lg"
                  className="font-body font-bold text-base px-8"
                  style={{
                    backgroundColor: "oklch(0.72 0.17 148)",
                    color: "oklch(0.15 0.05 255)",
                  }}
                  data-ocid="suburb.primary_button"
                >
                  Get a Free Quote
                </Button>
              </Link>
              <a href="tel:0488841883">
                <Button
                  size="lg"
                  variant="outline"
                  className="font-body font-bold text-base px-8 border-white/40 text-white hover:bg-white/10"
                  data-ocid="suburb.secondary_button"
                >
                  Call 0488 841 883
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2
              className="font-display text-2xl md:text-3xl font-bold mb-6"
              style={{ color: "oklch(0.22 0.1 255)" }}
            >
              End of Lease Cleaning in {suburb}, Brisbane ({postcode})
            </h2>

            {topParas.map((para) => (
              <p
                key={para.slice(0, 40)}
                className="font-body text-muted-foreground leading-relaxed mb-4 text-base"
              >
                {para}
              </p>
            ))}

            {secondImage && (
              <div className="my-8">
                <img
                  src={secondImage}
                  alt={secondAlt}
                  className="rounded-2xl w-full object-cover shadow-card"
                  style={{ maxHeight: "380px" }}
                />
              </div>
            )}

            {botParas.map((para) => (
              <p
                key={para.slice(0, 40)}
                className="font-body text-muted-foreground leading-relaxed mb-4 text-base"
              >
                {para}
              </p>
            ))}

            <h3
              className="font-display text-xl font-bold mt-8 mb-4"
              style={{ color: "oklch(0.22 0.1 255)" }}
            >
              What We Clean in {suburb} Properties
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {keyPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-3 p-3 rounded-lg bg-secondary/40"
                >
                  <CheckCircle
                    className="h-5 w-5 shrink-0 mt-0.5"
                    style={{ color: "oklch(0.55 0.15 148)" }}
                  />
                  <span className="font-body text-sm text-muted-foreground">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats / Trust Bar */}
      <section
        className="py-10"
        style={{
          background:
            "linear-gradient(90deg, oklch(0.22 0.1 255) 0%, oklch(0.30 0.14 258) 100%)",
        }}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-1"
              >
                <span className="font-display text-3xl font-bold text-white">
                  {stat.value}
                </span>
                <span className="font-body text-sm text-white/75">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E-A-T Section */}
      <section className="py-16 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2
              className="font-display text-2xl md:text-3xl font-bold mb-6"
              style={{ color: "oklch(0.22 0.1 255)" }}
            >
              Why Our Expertise Makes the Difference in {suburb}
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-4 text-base">
              Our team has spent more than 10 years doing bond cleans all across
              Brisbane — and {suburb} is one of our favourite suburbs to work
              in. We've seen every type of property, every type of surface, and
              every type of mess that a rental can throw at you. That experience
              means we know exactly what your property manager is looking for,
              and we know exactly how to deliver it. When you book with Tru Best
              Bond Cleaning Brisbane, you're not guessing — you're getting a
              team that has done this hundreds of times before.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-4 text-base">
              We hold full public liability insurance and every bond clean we do
              follows the REIQ-approved cleaning checklist. The REIQ (Real
              Estate Institute of Queensland) is the body that represents real
              estate agents in Queensland. Their checklist is the exact same
              list your agent will use when they inspect your property. By
              cleaning to REIQ standards, we make sure that every box is ticked,
              every surface is addressed, and nothing is left for your agent to
              complain about. We've helped over 500 Brisbane tenants get their
              full bond back — and we can help you too.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-4 text-base">
              We use professional-grade cleaning products that are matched to
              each surface type. Stone benchtops get a pH-neutral cleaner that
              won't etch or dull the surface. Timber floors get mopped with a
              specially formulated timber-safe solution. Bathroom tiles and
              grout get a heavy-duty but surface-safe acid cleaner that
              dissolves calcium and soap scum without causing damage. Stainless
              steel appliances get polished with the right product so they shine
              without streaks. Using the right product for the right surface is
              a skill that takes years to develop — and it's one of the things
              that separates us from cheaper, less experienced cleaners.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              {[
                {
                  icon: "🏆",
                  title: "10+ Years Experience",
                  desc: "Over a decade cleaning Brisbane bond properties to REIQ standard.",
                },
                {
                  icon: "🛡️",
                  title: "Fully Insured",
                  desc: "Public liability insurance protects you and your property at all times.",
                },
                {
                  icon: "✅",
                  title: "REIQ Standard",
                  desc: "We follow the exact checklist your real estate agent uses to inspect.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col items-center text-center p-5 rounded-2xl bg-background shadow-sm border"
                >
                  <span className="text-3xl mb-3">{item.icon}</span>
                  <h4
                    className="font-display text-base font-bold mb-2"
                    style={{ color: "oklch(0.22 0.1 255)" }}
                  >
                    {item.title}
                  </h4>
                  <p className="font-body text-sm text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      {testimonial && (
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h3
                className="font-display text-xl font-bold mb-6 text-center"
                style={{ color: "oklch(0.22 0.1 255)" }}
              >
                What {suburb} Tenants Say About Us
              </h3>
              <div
                className="rounded-2xl p-6 border-l-4 shadow-sm"
                style={{
                  borderLeftColor: "oklch(0.72 0.17 148)",
                  background: "oklch(0.97 0.02 148 / 0.4)",
                }}
              >
                <div className="flex gap-1 mb-3">
                  {[1, 2, 3, 4, 5].slice(0, testimonial.stars).map((n) => (
                    <Star
                      key={n}
                      className="h-5 w-5 fill-current"
                      style={{ color: "oklch(0.72 0.2 85)" }}
                    />
                  ))}
                </div>
                <p className="font-body text-base text-foreground leading-relaxed mb-3 italic">
                  "{testimonial.text}"
                </p>
                <p
                  className="font-body text-sm font-semibold"
                  style={{ color: "oklch(0.40 0.12 258)" }}
                >
                  — {testimonial.name}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* How We Guarantee Your Bond Back */}
      <section className="py-16 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2
              className="font-display text-2xl md:text-3xl font-bold mb-6"
              style={{ color: "oklch(0.22 0.1 255)" }}
            >
              How We Guarantee Your Bond Back in {suburb}
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-4 text-base">
              Our process starts before we even arrive at your {suburb}{" "}
              property. When you book with us, we confirm your move-out date and
              final inspection date. On the day of the clean, our team arrives
              with all their own equipment and a copy of the REIQ cleaning
              checklist. We work room by room, checking off every item as we go.
              Before we leave, our team leader does a full walk-through of the
              property to make sure nothing is missed. We take photos at the end
              of the clean to document the condition of the property. If your
              property manager raises any concerns during the final inspection,
              you simply contact us with the details and we come back to
              re-clean the affected areas.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-4 text-base">
              Our free re-clean policy is simple: if your property manager
              issues a cleaning defect notice within 72 hours of our clean, we
              return to the property and fix every item on the list — completely
              free of charge. No arguments, no hassle, no extra cost. We've
              built our reputation in {suburb} and across Brisbane by standing
              behind our work. We believe that a bond cleaning service should be
              judged by its results, not just its promises. That's why we back
              every single job we do with our written 100% bond back guarantee.
              Your bond is safe with Tru Best Bond Cleaning Brisbane.
            </p>

            <div
              className="rounded-2xl p-6 mt-4"
              style={{
                background: "oklch(0.22 0.1 255 / 0.05)",
                border: "1px solid oklch(0.22 0.1 255 / 0.15)",
              }}
            >
              <h4
                className="font-display text-lg font-bold mb-4"
                style={{ color: "oklch(0.22 0.1 255)" }}
              >
                Our 4-Step Bond Back Promise
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    step: "1",
                    title: "We Clean to REIQ Standard",
                    desc: "Every item on the agent's checklist is covered.",
                  },
                  {
                    step: "2",
                    title: "We Take Photos",
                    desc: "We document the clean before we leave.",
                  },
                  {
                    step: "3",
                    title: "We Stand By Our Work",
                    desc: "If there's a defect notice, we return free of charge.",
                  },
                  {
                    step: "4",
                    title: "You Get Your Bond Back",
                    desc: "Simple as that. 100% bond back, guaranteed.",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-3 items-start">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold text-sm"
                      style={{
                        background: "oklch(0.72 0.17 148)",
                        color: "oklch(0.15 0.05 255)",
                      }}
                    >
                      {item.step}
                    </div>
                    <div>
                      <p className="font-body text-sm font-semibold text-foreground">
                        {item.title}
                      </p>
                      <p className="font-body text-xs text-muted-foreground">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Author / Expert Bio */}
      <section className="py-8 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div
              className="flex items-center gap-4 p-5 rounded-xl border"
              style={{
                borderColor: "oklch(0.72 0.17 148 / 0.4)",
                background: "oklch(0.97 0.02 148 / 0.3)",
              }}
            >
              <Shield
                className="h-10 w-10 shrink-0"
                style={{ color: "oklch(0.55 0.15 148)" }}
              />
              <div>
                <p className="font-body text-sm font-semibold text-foreground">
                  Content reviewed by the Tru Best Bond Cleaning Brisbane team
                </p>
                <p className="font-body text-xs text-muted-foreground">
                  10+ years of professional bond cleaning experience across
                  Brisbane suburbs including {suburb}. REIQ-standard cleaning,
                  fully insured, and trusted by 500+ Brisbane tenants.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.22 0.1 255) 0%, oklch(0.32 0.12 258) 100%)",
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-white text-2xl md:text-3xl font-bold mb-4">
            Need Bond Cleaning in {suburb}?
          </h2>
          <p className="font-body text-white/80 text-lg mb-8 max-w-xl mx-auto">
            We service all of {suburb} and surrounding Brisbane suburbs. Fixed
            price, 100% bond back guarantee.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/contact">
              <Button
                size="lg"
                className="font-body font-bold text-base px-8"
                style={{
                  backgroundColor: "oklch(0.72 0.17 148)",
                  color: "oklch(0.15 0.05 255)",
                }}
                data-ocid="suburb.primary_button"
              >
                Book Your Bond Clean
              </Button>
            </Link>
            <a href="tel:0488841883">
              <Button
                size="lg"
                variant="outline"
                className="font-body font-bold text-base px-8 border-white/40 text-white hover:bg-white/10"
                data-ocid="suburb.secondary_button"
              >
                Call 0488 841 883
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
