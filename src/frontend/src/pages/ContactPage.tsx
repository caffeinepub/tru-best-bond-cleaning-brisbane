import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";
import { useMetaTags } from "../hooks/useMetaTags";

const SERVICES = [
  "Bond Cleaning",
  "End of Lease Cleaning",
  "Carpet Cleaning",
  "Oven Cleaning",
  "Window Cleaning",
  "Full Package (All Services)",
  "Other / Not Sure",
];

// Encoded recipient — not visible in rendered HTML
const getRecipient = () => {
  const parts = ["humptydumptybondcleaning", "gmail.com"];
  return parts.join("@");
};

export default function ContactPage() {
  useMetaTags({
    title: "Contact Tru Best Bond Cleaning Brisbane | Free Quote",
    description:
      "Get a free bond cleaning quote in Brisbane. Fill in our form or WhatsApp us on 0488841883. Same-day bookings available. 100% bond back guarantee.",
    ogImage: "/assets/generated/hero-bond-cleaning.dim_1200x600.jpg",
    canonical: "https://trubondcleaningbrisbane.com/contact",
  });

  const { actor } = useActor();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    address: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.service) {
      toast.error("Please fill in your name, email, and service type.");
      return;
    }
    setSubmitting(true);

    // Submit to backend
    try {
      if (actor) {
        await actor.submitContactForm(
          form.name,
          form.email,
          form.phone,
          form.service,
          form.address,
          form.message,
        );
      }
    } catch (err) {
      console.error("Backend submission error:", err);
    }

    // Open mailto
    const subject = encodeURIComponent(
      `Bond Cleaning Enquiry — ${form.service} — ${form.name}`,
    );
    const body = encodeURIComponent(
      `Hi Tru Best Bond Cleaning,\n\nI would like to enquire about: ${form.service}\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nProperty Address: ${form.address}\n\nMessage:\n${form.message}\n\nThank you.`,
    );
    const recipient = getRecipient();
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;

    setSubmitting(false);
    setSubmitted(true);
    toast.success(
      "Your email client has opened. Please send the email to complete your enquiry!",
    );
  };

  return (
    <div>
      {/* Hero */}
      <section
        className="py-16"
        style={{ backgroundColor: "oklch(0.22 0.1 255)" }}
      >
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="font-display text-white text-4xl md:text-5xl font-bold mb-4">
            Get a Free Bond Cleaning Quote
          </h1>
          <p className="font-body text-white/80 text-lg">
            Tell us about your property and we'll give you a fixed price — no
            surprises. We reply within the hour.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              <div>
                <h2
                  className="font-display text-xl font-bold mb-4"
                  style={{ color: "oklch(0.22 0.1 255)" }}
                >
                  Contact Us
                </h2>
                <div className="space-y-4">
                  <a
                    href="tel:0488841883"
                    className="flex items-center gap-3 p-4 bg-secondary/40 rounded-xl hover:bg-secondary/60 transition-colors"
                  >
                    <Phone
                      className="h-5 w-5"
                      style={{ color: "oklch(0.55 0.15 148)" }}
                    />
                    <div>
                      <p className="font-body text-xs text-muted-foreground">
                        Call Us
                      </p>
                      <p
                        className="font-display font-bold text-sm"
                        style={{ color: "oklch(0.22 0.1 255)" }}
                      >
                        0488 841 883
                      </p>
                    </div>
                  </a>
                  <a
                    href="https://wa.me/61488841883"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-xl text-white transition-colors"
                    style={{ backgroundColor: "#25D366" }}
                    data-ocid="contact.primary_button"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <div>
                      <p className="font-body text-xs text-white/80">
                        WhatsApp
                      </p>
                      <p className="font-display font-bold text-sm">
                        Message Us Now
                      </p>
                    </div>
                  </a>
                  <div className="flex items-center gap-3 p-4 bg-secondary/40 rounded-xl">
                    <MapPin
                      className="h-5 w-5"
                      style={{ color: "oklch(0.55 0.15 148)" }}
                    />
                    <div>
                      <p className="font-body text-xs text-muted-foreground">
                        We Service
                      </p>
                      <p
                        className="font-display font-bold text-sm"
                        style={{ color: "oklch(0.22 0.1 255)" }}
                      >
                        All Brisbane Suburbs
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-secondary/40 rounded-xl">
                    <Clock
                      className="h-5 w-5"
                      style={{ color: "oklch(0.55 0.15 148)" }}
                    />
                    <div>
                      <p className="font-body text-xs text-muted-foreground">
                        Hours
                      </p>
                      <p
                        className="font-display font-bold text-sm"
                        style={{ color: "oklch(0.22 0.1 255)" }}
                      >
                        Mon–Sat: 7am – 6pm
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="p-5 rounded-xl border-2"
                style={{
                  borderColor: "oklch(0.72 0.17 148)",
                  backgroundColor: "oklch(0.72 0.17 148 / 0.05)",
                }}
              >
                <p
                  className="font-display font-bold text-sm mb-1"
                  style={{ color: "oklch(0.22 0.1 255)" }}
                >
                  🏆 100% Bond Back Guarantee
                </p>
                <p className="font-body text-xs text-muted-foreground">
                  If your property manager isn't satisfied, we come back and
                  re-clean for free within 72 hours.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div
                  className="text-center py-12 bg-secondary/30 rounded-2xl"
                  data-ocid="contact.success_state"
                >
                  <div className="text-5xl mb-4">✅</div>
                  <h2
                    className="font-display text-2xl font-bold mb-2"
                    style={{ color: "oklch(0.22 0.1 255)" }}
                  >
                    Thanks! Check Your Email App
                  </h2>
                  <p className="font-body text-muted-foreground max-w-sm mx-auto">
                    Your email client should have opened with your enquiry
                    pre-filled. Please send the email to complete your booking
                    request. We'll reply within the hour!
                  </p>
                  <Button
                    className="mt-6 font-body font-bold"
                    style={{
                      backgroundColor: "oklch(0.22 0.1 255)",
                      color: "white",
                    }}
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Enquiry
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5 bg-card p-8 rounded-2xl shadow-card border border-border"
                >
                  <h2
                    className="font-display text-xl font-bold"
                    style={{ color: "oklch(0.22 0.1 255)" }}
                  >
                    Request a Free Quote
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label
                        htmlFor="name"
                        className="font-body font-semibold text-sm"
                      >
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="e.g. Sarah Johnson"
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        required
                        data-ocid="contact.input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="font-body font-semibold text-sm"
                      >
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="e.g. sarah@email.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        required
                        data-ocid="contact.input"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label
                        htmlFor="phone"
                        className="font-body font-semibold text-sm"
                      >
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="e.g. 0412 345 678"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        data-ocid="contact.input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="font-body font-semibold text-sm">
                        Service Type *
                      </Label>
                      <Select
                        value={form.service}
                        onValueChange={(v) => setForm({ ...form, service: v })}
                      >
                        <SelectTrigger data-ocid="contact.select">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {SERVICES.map((s) => (
                            <SelectItem key={s} value={s}>
                              {s}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="address"
                      className="font-body font-semibold text-sm"
                    >
                      Property Address
                    </Label>
                    <Input
                      id="address"
                      type="text"
                      placeholder="e.g. 12 Smith St, Paddington QLD 4064"
                      value={form.address}
                      onChange={(e) =>
                        setForm({ ...form, address: e.target.value })
                      }
                      data-ocid="contact.input"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="message"
                      className="font-body font-semibold text-sm"
                    >
                      Message / Additional Details
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your property — number of bedrooms, bathrooms, special requirements, etc."
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      data-ocid="contact.textarea"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={submitting}
                    className="w-full font-body font-bold text-base"
                    style={{
                      backgroundColor: "oklch(0.22 0.1 255)",
                      color: "white",
                    }}
                    data-ocid="contact.submit_button"
                  >
                    {submitting
                      ? "Opening Your Email..."
                      : "Send Enquiry via Email"}
                  </Button>
                  <p className="font-body text-xs text-center text-muted-foreground">
                    This will open your email app with your enquiry pre-filled.
                    Just hit send!
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
