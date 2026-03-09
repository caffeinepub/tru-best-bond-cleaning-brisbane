import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { CheckCircle } from "lucide-react";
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
}: SuburbPageProps) {
  useMetaTags({
    title: `Bond Cleaning ${suburb} Brisbane | Tru Best Bond Cleaning`,
    description: description.slice(0, 160),
    ogImage: heroImage,
    canonical: `https://trubondcleaningbrisbane.com/bond-cleaning-${slug}`,
  });

  const mid = Math.floor(paragraphs.length / 2);
  const topParas = paragraphs.slice(0, mid);
  const botParas = paragraphs.slice(mid);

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
