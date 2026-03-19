import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  Award,
  CheckCircle,
  Clock,
  MapPin,
  Shield,
  Star,
  Users,
} from "lucide-react";
import { useMetaTags } from "../hooks/useMetaTags";
import { suburbs } from "./suburbs/index";

const services = [
  {
    href: "/bond-cleaning",
    title: "Bond Cleaning",
    icon: "🏠",
    desc: "Full bond clean that meets real estate standards. We cover every room, every surface, every detail.",
  },
  {
    href: "/end-of-lease-cleaning",
    title: "End of Lease Cleaning",
    icon: "🔑",
    desc: "Moving out? We make your rental property spotless so you get your full deposit back.",
  },
  {
    href: "/carpet-cleaning",
    title: "Carpet Cleaning",
    icon: "🧹",
    desc: "Steam cleaning, stain removal, and deodorising to make your carpets look brand new.",
  },
  {
    href: "/oven-cleaning",
    title: "Oven Cleaning",
    icon: "♨️",
    desc: "Deep clean your oven, stovetop, and rangehood. No grease left behind — sparkling clean.",
  },
  {
    href: "/window-cleaning",
    title: "Window Cleaning",
    icon: "🪟",
    desc: "Streak-free windows inside and out. We clean frames, tracks, and sills too.",
  },
  {
    href: "/contact",
    title: "Custom Packages",
    icon: "📦",
    desc: "Need something special? We build custom cleaning packages to fit your property and budget.",
  },
];

const whyUs = [
  {
    icon: Shield,
    title: "100% Bond Back Guarantee",
    desc: "If your landlord isn't happy, we come back and fix it — for free.",
  },
  {
    icon: Award,
    title: "Licensed & Insured",
    desc: "We're fully insured and compliant with Queensland tenancy laws.",
  },
  {
    icon: Users,
    title: "Experienced Team",
    desc: "Our cleaners have done hundreds of bond cleans across Brisbane.",
  },
  {
    icon: Clock,
    title: "Same-Day Booking",
    desc: "Last-minute move-out? We've got you. Book online or call us now.",
  },
  {
    icon: CheckCircle,
    title: "REIQ Approved Checklist",
    desc: "We follow the real estate industry standard checklist for every clean.",
  },
  {
    icon: Star,
    title: "5-Star Reviews",
    desc: "Hundreds of happy Brisbane tenants trust us to get their bond back.",
  },
];

const testimonials = [
  {
    name: "Sarah M.",
    suburb: "Paddington, Brisbane",
    stars: 5,
    text: "Tru Best Bond Cleaning did an incredible job on our 3-bedroom house in Paddington. The team was on time, professional, and super thorough. Got our full bond back without any issues. Highly recommend!",
  },
  {
    name: "James T.",
    suburb: "Fortitude Valley, Brisbane",
    stars: 5,
    text: "I was stressed about my bond clean but these guys made it so easy. They cleaned everything — even the oven looked brand new! The real estate agent was really impressed. Will definitely use them again.",
  },
  {
    name: "Priya K.",
    suburb: "Woolloongabba, Brisbane",
    stars: 5,
    text: "Amazing service! Booked online the night before and they showed up right on time. The apartment was spotless when they finished. Got 100% of my bond back. Best bond cleaners in Brisbane, no doubt!",
  },
];

const steps = [
  {
    step: "1",
    title: "Get a Free Quote",
    desc: "Tell us your property details and we'll give you a fixed price — no surprises.",
  },
  {
    step: "2",
    title: "Book Online or Call",
    desc: "Pick a date and time that suits you. Same-day bookings available.",
  },
  {
    step: "3",
    title: "We Clean Everything",
    desc: "Our team arrives fully equipped and cleans to REIQ standards.",
  },
  {
    step: "4",
    title: "Get Your Bond Back",
    desc: "We guarantee you get your full bond back or we re-clean for free.",
  },
];

const topCompanies = [
  {
    name: "Fantastic Cleaners",
    website: "https://www.fantasticcleaners.com.au",
    desc: "Fantastic Cleaners is one of Australia's largest cleaning companies, with a strong presence across Brisbane. They offer comprehensive bond cleaning packages backed by a satisfaction guarantee. Their team uses professional-grade equipment and eco-friendly products. They're known for reliable scheduling, transparent pricing, and experienced cleaners who know exactly what real estate agents look for during end-of-lease inspections. Book online easily through their well-designed website.",
  },
  {
    name: "Jim's Cleaning",
    website: "https://www.jimscleaning.com.au",
    desc: "Jim's Cleaning is part of the iconic Jim's Group franchise, trusted by Australians for decades. Their Brisbane bond cleaning teams are locally owned and operated, which means personal service and strong local knowledge. Jim's offer a satisfaction guarantee and follow a comprehensive checklist approved by real estate agents. They're well-regarded for punctuality, attention to detail, and excellent communication before, during, and after the clean.",
  },
  {
    name: "UrbanYou",
    website: "https://www.urbanyou.com.au",
    desc: "UrbanYou is a modern cleaning platform that connects Brisbane tenants with vetted, professional cleaners. They specialise in end-of-lease and bond cleaning, and their platform makes booking fast and hassle-free. UrbanYou cleaners are background-checked and trained to meet real estate inspection standards. Their transparent pricing and online booking system make them a top choice for young professionals and busy families in Brisbane who want a reliable, tech-forward cleaning solution.",
  },
  {
    name: "Whizz",
    website: "https://www.whizz.com.au",
    desc: "Whizz is a premium on-demand cleaning service available in Brisbane. They offer flexible scheduling, professional cleaners, and a strong focus on customer satisfaction. Their bond cleaning service covers all the key areas that landlords and agents check during inspections. Whizz cleaners bring their own equipment and supplies, and the company backs every job with a re-clean guarantee. Their easy-to-use app and responsive customer service make them a popular choice across Brisbane suburbs.",
  },
  {
    name: "Tru Best Bond Cleaning Brisbane",
    website: "https://trubondcleaningbrisbane.com",
    desc: "Tru Best Bond Cleaning Brisbane is your local Brisbane bond cleaning specialist. We combine years of experience with a genuine commitment to getting you your full bond back. Our team follows the REIQ-approved cleaning checklist and uses professional-grade products. We offer competitive fixed prices, same-day bookings, and a 100% bond back guarantee. With hundreds of five-star reviews from Brisbane tenants, we're proud to be one of the most trusted bond cleaning companies in South East Queensland.",
  },
];

const faqItems = [
  {
    q: "What is bond cleaning and why is it required?",
    a: "Bond cleaning (also called exit cleaning or end-of-lease cleaning) is a thorough, top-to-bottom clean of a rental property when a tenant moves out. It's required by landlords and property managers to make sure the property is returned to the same condition it was in when you first moved in. In Queensland, tenants must leave the property in a clean and tidy state. If you don't do a proper bond clean, your landlord can deduct money from your rental bond to pay for professional cleaning. A good bond clean covers every room, including kitchens, bathrooms, bedrooms, living areas, carpets, windows, and outdoor areas.",
  },
  {
    q: "Why is bond cleaning important?",
    a: "Bond cleaning is important because your rental bond — which is usually 4 weeks' rent — is at stake. If the property isn't clean to the required standard, your landlord can deduct the cost of cleaning from your bond. In Brisbane, the average rental bond for a 3-bedroom house is over $5,000. That's a lot of money to lose! A professional bond clean protects your money and your rental history. Real estate agents use strict checklists during final inspections. A professional bond cleaning company like Tru Best Bond Cleaning Brisbane knows exactly what agents look for and makes sure every box is ticked.",
  },
  {
    q: "How much does a bond clean cost?",
    a: "The cost of a bond clean in Brisbane depends on the size of your property and the services needed. Here's a rough guide:\n• Studio/1 Bedroom: $200–$350\n• 2 Bedrooms: $300–$450\n• 3 Bedrooms: $400–$600\n• 4 Bedrooms: $500–$750\n• 5+ Bedrooms: $650+\n\nAdd-ons like carpet steam cleaning, oven deep cleaning, and window cleaning can add to the cost. At Tru Best Bond Cleaning Brisbane, we give you a fixed price upfront — no hidden fees. Call us on 0488 841 883 or use our online form for a free quote.",
  },
  {
    q: "What is a full bond cleaning?",
    a: "A full bond clean is a complete, detailed clean of your entire rental property from top to bottom. It covers:\n\n✅ All bedrooms — vacuuming, mopping, wiping surfaces, cleaning ceiling fans, light switches, and skirting boards\n✅ Kitchen — oven, stovetop, rangehood, benchtops, cupboards inside and out, sink, splashback\n✅ Bathrooms & toilets — shower screens, tiles, grouting, toilet, basin, mirrors\n✅ Living & dining areas — floors, walls, windows, blinds\n✅ Laundry — machine, tub, surfaces\n✅ Windows — internal and external glass, frames, tracks\n✅ Carpets — vacuuming (steam cleaning extra)\n✅ Outdoor areas — balconies, patios, garages\n\nA full bond clean follows the REIQ (Real Estate Institute of Queensland) checklist to make sure it meets your real estate agent's standards.",
  },
  {
    q: "Which are the top rated bond cleaning companies near me?",
    a: "",
  },
  {
    q: "Which cleaning products are best for bond cleaning?",
    a: "Professional bond cleaners use a mix of commercial-grade and eco-friendly products. Here are the best ones:\n\n🧴 All-Purpose Cleaners: Selleys Sugar Soap (great for walls and skirting boards), Ajax Spray n' Wipe\n🚿 Bathroom & Mould: Exit Mould, Domestos Thick Bleach, Shower Power\n🍳 Kitchen & Oven: Easy-Off Oven Cleaner, Jif Cream Cleanser, Degreaser sprays\n🪟 Windows & Glass: Windex Glass Cleaner, White King Glass\n🧹 Floors: Pine O Cleen Floor Cleaner, Pledge Floor Cleaner\n🌿 Eco Options: Method All-Purpose, Ecover products\n\nAt Tru Best Bond Cleaning Brisbane, we bring all the products and equipment needed — you don't need to supply a thing!",
  },
  {
    q: "How much does a professional bond cleaning typically cost?",
    a: "Professional bond cleaning in Brisbane typically costs between $200 and $750+ depending on the property size. The key factors are:\n\n• Number of bedrooms and bathrooms\n• Size of the kitchen (bigger kitchens take more time)\n• Whether carpets need steam cleaning (usually $30–$60 per room)\n• The condition of the property (heavily soiled homes cost more)\n• Whether you need oven, window, or wall cleaning\n\nMost companies charge a fixed rate (recommended) or an hourly rate ($35–$60/hour per cleaner). Always choose a company that offers a bond back guarantee so you're protected if the agent isn't happy. Get a free quote from Tru Best Bond Cleaning Brisbane — call 0488 841 883 today.",
  },
  {
    q: "What products are best for bond cleaning carpets?",
    a: "For bond cleaning carpets, professional steam cleaning is the gold standard. But for spot treatment and deodorising, these products work great:\n\n🔵 Bissell Professional Pet Stain & Odour Remover — perfect for stubborn stains. Available on Amazon AU\n🔵 Woolite Carpet & Upholstery Cleaner — gentle and effective. Available at Bunnings\n🔵 Britex Carpet Cleaner (rent from Woolworths/Coles) — a DIY steam cleaning machine that gives professional results\n🔵 Sard Wonder Carpet Stain Remover — excellent for red wine, pet stains, and food spills\n🔵 White King Carpet Fresh — for deodorising before vacuuming\n\nFor a full bond clean, always hire a professional carpet steam cleaner. Most real estate agents require carpet steam cleaning receipts as evidence. Tru Best Bond Cleaning Brisbane offers carpet steam cleaning as part of our full bond clean packages.",
  },
  {
    q: "How to choose a reliable bond cleaner?",
    a: "Here's what to look for when choosing a bond cleaner in Brisbane:\n\n✅ Bond Back Guarantee — they should offer to re-clean for free if the agent isn't satisfied\n✅ REIQ Checklist — they should clean to Real Estate Institute of Queensland standards\n✅ Fixed Pricing — no hidden fees or nasty surprises\n✅ Insurance — they must be fully insured for public liability\n✅ Reviews — check Google, Facebook, and Trustpilot for real reviews from Brisbane tenants\n✅ Experience — look for a company that's done hundreds of bond cleans in your area\n✅ Licensed Business — check they have an ABN and are operating legally\n✅ What's included — make sure carpets, oven, and windows are covered\n\nTru Best Bond Cleaning Brisbane ticks every single one of these boxes. Call us for a free quote: 0488 841 883.",
  },
  {
    q: "How to find a reliable bond cleaning in your city?",
    a: "Finding a reliable bond cleaner in your city comes down to checking five key things:\n\n✅ 1. Bond Back Guarantee — Always choose a company that offers a written guarantee to re-clean for free if your property manager is not satisfied. This is the most important sign of a trustworthy bond cleaner.\n\n✅ 2. Verified Reviews — Look for Google reviews with photos and detailed descriptions. A company with hundreds of 5-star reviews across multiple platforms is a reliable choice. Be wary of businesses with only a handful of reviews.\n\n✅ 3. REIQ-Approved Checklist — In Queensland, the Real Estate Institute of Queensland (REIQ) has an approved cleaning checklist. Ask your cleaner if they follow it. If they do not know what the REIQ checklist is, look elsewhere.\n\n✅ 4. Fixed Pricing and Written Quote — A reliable bond cleaner gives you a fixed price upfront, in writing. Avoid companies that quote an hourly rate — bond cleans can take much longer than expected and the bill can blow out.\n\n✅ 5. Insurance and ABN — Your bond cleaner must be fully insured (public liability) and have a valid Australian Business Number (ABN). Ask to see their insurance certificate if you are unsure.\n\n💡 Pro tip: In Brisbane, Tru Best Bond Cleaning Brisbane meets all five of these criteria. We offer a 100% bond back guarantee, hundreds of 5-star reviews, REIQ-standard cleaning, fixed pricing, and full insurance. Call us on 0488 841 883 for a free quote.",
  },
  {
    q: "Can I book a bond cleaning company online with a satisfaction guarantee?",
    a: "Yes! You can book Tru Best Bond Cleaning Brisbane online right now. We offer:\n\n✅ Online booking — quick and easy form on our website\n✅ Same-day bookings — for last-minute move-outs\n✅ 100% Bond Back Guarantee — if your agent isn't satisfied, we come back and re-clean for free\n✅ Fixed pricing — know exactly what you'll pay before we start\n✅ Professional team — fully trained, insured, and background-checked\n\nBooking a bond clean online in Brisbane has never been easier. Simply fill in our contact form, tell us your property details, and we'll confirm your booking within the hour. You can also WhatsApp us or call 0488 841 883 for an instant quote.",
  },
  {
    q: "How much is a cleaner per hour in Brisbane?",
    a: "In Brisbane, professional cleaners typically charge:\n\n• Regular house cleaning: $35–$50 per hour\n• Bond/end-of-lease cleaning: $40–$60 per hour per cleaner\n• Specialised cleaning (carpets, windows, oven): $50–$80 per hour\n\nHowever, for bond cleaning, we always recommend choosing a fixed-price package rather than an hourly rate. With fixed pricing, you know exactly what you'll pay, and you're protected by a bond back guarantee. Hourly rates can blow out if the property is dirtier than expected. At Tru Best Bond Cleaning Brisbane, we offer transparent fixed pricing with no surprises.",
  },
  {
    q: "How much is end of lease clean in Australia? How much to pay a cleaner for 3 hours? What is the 20-minute rule in cleaning?",
    a: "**End of lease clean cost in Australia:**\nAcross Australia, end of lease cleaning typically costs:\n• 1 bedroom: $180–$350\n• 2 bedrooms: $280–$450\n• 3 bedrooms: $380–$600\n• 4 bedrooms: $480–$750\n\n**How much to pay a cleaner for 3 hours:**\nFor a regular cleaner, 3 hours at $40–$50/hour = $120–$150. For specialised bond cleaning, 3 hours at $50–$60/hour = $150–$180 per cleaner. Most bond cleans require 2–4 cleaners working for 3–6 hours.\n\n**What is the 20-minute rule in cleaning?**\nThe 20-minute rule is a popular home cleaning method where you set a 20-minute timer and clean as much as possible in that time, focusing on one room at a time. It's a great way to make regular cleaning feel less overwhelming. However, for a bond clean, you can't rely on this method — a proper bond clean takes several hours and needs to cover every inch of the property to meet real estate inspection standards.",
  },
];

export default function HomePage() {
  useMetaTags({
    title: "Tru Best Bond Cleaning Brisbane | 100% Bond Back Guarantee",
    description:
      "Brisbane's #1 bond cleaning service. Get your full bond back with Tru Best Bond Cleaning Brisbane. Professional, affordable, and satisfaction guaranteed. Call 0488841883.",
    ogImage: "/assets/generated/hero-bond-cleaning.dim_1200x600.jpg",
    canonical: "https://trubondcleaningbrisbane.com/",
  });

  return (
    <div>
      {/* ===== HERO ===== */}
      <section
        className="relative overflow-hidden"
        style={{ minHeight: "560px" }}
      >
        <img
          src="/assets/generated/hero-bond-cleaning.dim_1200x600.jpg"
          alt="Professional bond cleaning Brisbane - sparkling clean home interior"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient" />
        <div
          className="relative container mx-auto px-4 py-24 flex flex-col items-start justify-center"
          style={{ minHeight: "560px" }}
        >
          <div className="max-w-2xl">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-body font-semibold mb-4"
              style={{
                backgroundColor: "oklch(0.72 0.17 148 / 0.2)",
                color: "oklch(0.85 0.15 148)",
              }}
            >
              <Star className="h-3 w-3 fill-current" />
              Brisbane's #1 Bond Cleaning Service
            </div>
            <h1 className="font-display text-white text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 text-balance">
              Brisbane's Best Bond Cleaning Service —{" "}
              <span style={{ color: "oklch(0.72 0.17 148)" }}>
                100% Bond Back Guarantee
              </span>
            </h1>
            <p className="font-body text-white/85 text-lg md:text-xl mb-8 leading-relaxed">
              Moving out of your rental? We clean your property from top to
              bottom so your landlord is happy and you get every dollar of your
              bond back. Fast, affordable, and guaranteed.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact">
                <Button
                  size="lg"
                  className="font-body font-bold text-base px-8"
                  style={{
                    backgroundColor: "oklch(0.72 0.17 148)",
                    color: "oklch(0.15 0.05 255)",
                  }}
                  data-ocid="hero.primary_button"
                >
                  Get a Free Quote
                </Button>
              </Link>
              <a href="tel:0488841883">
                <Button
                  size="lg"
                  variant="outline"
                  className="font-body font-bold text-base px-8 border-white/40 text-white hover:bg-white/10"
                  data-ocid="hero.secondary_button"
                >
                  Call 0488 841 883
                </Button>
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-4">
              {[
                "✅ 100% Bond Back Guarantee",
                "✅ Same-Day Bookings",
                "✅ Fixed Pricing",
              ].map((t) => (
                <span key={t} className="font-body text-white/80 text-sm">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="py-16 section-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2
              className="font-display text-3xl md:text-4xl font-bold mb-3"
              style={{ color: "oklch(0.22 0.1 255)" }}
            >
              Our Cleaning Services
            </h2>
            <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto">
              We cover everything you need to pass your final inspection and get
              your full bond back.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <Link key={s.href} to={s.href}>
                <div
                  className="bg-card rounded-xl p-6 shadow-card card-hover border border-border h-full"
                  data-ocid={`services.item.${i + 1}`}
                >
                  <div className="text-3xl mb-3">{s.icon}</div>
                  <h3
                    className="font-display text-lg font-bold mb-2"
                    style={{ color: "oklch(0.22 0.1 255)" }}
                  >
                    {s.title}
                  </h3>
                  <p className="font-body text-muted-foreground text-sm leading-relaxed">
                    {s.desc}
                  </p>
                  <span
                    className="mt-4 inline-flex items-center font-body text-sm font-semibold"
                    style={{ color: "oklch(0.55 0.15 148)" }}
                  >
                    Learn More →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section
        className="py-16"
        style={{ backgroundColor: "oklch(0.22 0.1 255)" }}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3 text-white">
              Why Choose Tru Best?
            </h2>
            <p className="font-body text-white/70 text-lg max-w-2xl mx-auto">
              We're not just cleaners — we're your bond back specialists.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((item, i) => (
              <div
                key={item.title}
                className="flex gap-4 p-5 rounded-xl"
                style={{ backgroundColor: "oklch(0.28 0.1 255)" }}
                data-ocid={`why.item.${i + 1}`}
              >
                <item.icon
                  className="h-6 w-6 shrink-0 mt-0.5"
                  style={{ color: "oklch(0.72 0.17 148)" }}
                />
                <div>
                  <h3 className="font-display text-white font-bold text-base mb-1">
                    {item.title}
                  </h3>
                  <p className="font-body text-white/70 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2
              className="font-display text-3xl md:text-4xl font-bold mb-3"
              style={{ color: "oklch(0.22 0.1 255)" }}
            >
              How It Works — 4 Simple Steps
            </h2>
            <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto">
              Getting your bond back is easy with Tru Best Bond Cleaning
              Brisbane.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div
                key={step.step}
                className="text-center p-6"
                data-ocid={`steps.item.${step.step}`}
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white font-display font-bold text-2xl mx-auto mb-4"
                  style={{ backgroundColor: "oklch(0.22 0.1 255)" }}
                >
                  {step.step}
                </div>
                <h3
                  className="font-display font-bold text-lg mb-2"
                  style={{ color: "oklch(0.22 0.1 255)" }}
                >
                  {step.title}
                </h3>
                <p className="font-body text-muted-foreground text-sm">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/contact">
              <Button
                size="lg"
                className="font-body font-bold text-base px-8"
                style={{
                  backgroundColor: "oklch(0.72 0.17 148)",
                  color: "oklch(0.15 0.05 255)",
                }}
                data-ocid="steps.primary_button"
              >
                Book Your Bond Clean Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-16 section-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2
              className="font-display text-3xl md:text-4xl font-bold mb-3"
              style={{ color: "oklch(0.22 0.1 255)" }}
            >
              What Brisbane Tenants Say
            </h2>
            <p className="font-body text-muted-foreground text-lg">
              Real reviews from real customers across Brisbane.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className="bg-card rounded-xl p-6 shadow-card border border-border"
                data-ocid={`testimonials.item.${i + 1}`}
              >
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.stars }, (_, j) => (
                    <Star
                      key={`${t.name}-star-${j}`}
                      className="h-4 w-4 fill-current"
                      style={{ color: "oklch(0.75 0.17 70)" }}
                    />
                  ))}
                </div>
                <p className="font-body text-sm leading-relaxed mb-4 text-muted-foreground">
                  "{t.text}"
                </p>
                <div>
                  <p
                    className="font-display font-bold text-sm"
                    style={{ color: "oklch(0.22 0.1 255)" }}
                  >
                    {t.name}
                  </p>
                  <p className="font-body text-xs text-muted-foreground">
                    {t.suburb}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SUBURBS WE SERVE ===== */}
      <section className="py-16 bg-background" id="suburbs">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2
              className="font-display text-3xl md:text-4xl font-bold mb-3"
              style={{ color: "oklch(0.22 0.1 255)" }}
            >
              Suburbs We Serve in Brisbane
            </h2>
            <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto">
              We offer professional bond cleaning across Brisbane's most popular
              suburbs. Click your suburb to learn more.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {suburbs.map((s, i) => (
              <Link
                key={s.slug}
                to={`/bond-cleaning-${s.slug}` as "/bond-cleaning-paddington"}
              >
                <div
                  className="bg-card rounded-xl p-6 shadow-card card-hover border border-border h-full group"
                  data-ocid={`suburbs.item.${i + 1}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: "oklch(0.72 0.17 148 / 0.15)" }}
                    >
                      <MapPin
                        className="h-5 w-5"
                        style={{ color: "oklch(0.55 0.15 148)" }}
                      />
                    </div>
                    <span
                      className="font-body text-xs font-semibold px-2 py-1 rounded-full"
                      style={{
                        backgroundColor: "oklch(0.22 0.1 255 / 0.08)",
                        color: "oklch(0.22 0.1 255)",
                      }}
                    >
                      {s.postcode}
                    </span>
                  </div>
                  <h3
                    className="font-display text-lg font-bold mb-1"
                    style={{ color: "oklch(0.22 0.1 255)" }}
                  >
                    {s.suburb}
                  </h3>
                  <p className="font-body text-muted-foreground text-sm leading-relaxed mb-3">
                    Bond cleaning in {s.suburb}
                  </p>
                  <span
                    className="inline-flex items-center font-body text-sm font-semibold group-hover:underline"
                    style={{ color: "oklch(0.55 0.15 148)" }}
                  >
                    View details →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-16 section-gradient" id="faq">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2
              className="font-display text-3xl md:text-4xl font-bold mb-3"
              style={{ color: "oklch(0.22 0.1 255)" }}
            >
              Frequently Asked Questions
            </h2>
            <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to know about bond cleaning in Brisbane.
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-3">
              {faqItems.map((item, i) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${i}`}
                  className="border border-border rounded-xl px-5 shadow-xs bg-card"
                  data-ocid={`faq.item.${i + 1}`}
                >
                  <AccordionTrigger
                    className="font-display font-semibold text-left py-4"
                    style={{ color: "oklch(0.22 0.1 255)" }}
                  >
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4">
                    {i === 4 ? (
                      <div className="space-y-4">
                        <p className="font-body text-sm text-muted-foreground">
                          Here are the top 5 bond cleaning companies serving
                          Brisbane tenants:
                        </p>
                        {topCompanies.map((c, ci) => (
                          <div
                            key={c.name}
                            className="p-4 rounded-lg border border-border bg-secondary/30"
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <span
                                className="font-display font-bold text-sm"
                                style={{ color: "oklch(0.22 0.1 255)" }}
                              >
                                {ci + 1}. {c.name}
                              </span>
                              <a
                                href={c.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-body text-xs underline"
                                style={{ color: "oklch(0.55 0.15 148)" }}
                              >
                                {c.website.replace("https://", "")}
                              </a>
                            </div>
                            <p className="font-body text-xs text-muted-foreground leading-relaxed">
                              {c.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="font-body text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                        {item.a}
                      </div>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* ===== BOTTOM CTA ===== */}
      <section
        className="py-16"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.22 0.1 255) 0%, oklch(0.32 0.12 258) 100%)",
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-white text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Your Bond Back?
          </h2>
          <p className="font-body text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Book your bond clean today. Fixed price, 100% guarantee, and
            same-day bookings available.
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
                data-ocid="cta.primary_button"
              >
                Book Online Now
              </Button>
            </Link>
            <a
              href="https://wa.me/61488841883"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                variant="outline"
                className="font-body font-bold text-base px-8 border-white/40 text-white hover:bg-white/10"
                data-ocid="cta.secondary_button"
              >
                WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
