import type { Beautician, Service } from "@/backend";
import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useActiveBeauticians,
  useActiveServices,
  useSubmitLead,
} from "@/hooks/useQueries";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Shield,
  Sparkles,
  Star,
  Youtube,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

// Static fallback services shown while backend loads
const staticServices = [
  {
    id: "1",
    name: "Bridal Makeup",
    description: "Full bridal transformation for your special day",
    basePrice: 8000n,
    durationMinutes: 180n,
    category: "makeup" as const,
    isActive: true,
    depositPercent: 30n,
  },
  {
    id: "2",
    name: "Luxury Facial",
    description: "Deep cleanse & rejuvenation with premium products",
    basePrice: 2500n,
    durationMinutes: 60n,
    category: "skin" as const,
    isActive: true,
    depositPercent: 30n,
  },
  {
    id: "3",
    name: "Hair Styling",
    description: "Cut, colour, and styling by expert stylists",
    basePrice: 1500n,
    durationMinutes: 90n,
    category: "hair" as const,
    isActive: true,
    depositPercent: 30n,
  },
  {
    id: "4",
    name: "Nail Art",
    description: "Creative nail art and long-lasting gel extensions",
    basePrice: 800n,
    durationMinutes: 60n,
    category: "nails" as const,
    isActive: true,
    depositPercent: 30n,
  },
];

// Static fallback beauticians
const staticBeauticians: Beautician[] = [
  {
    id: 1n,
    name: "Sangeeta Kareli",
    specializations: ["Bridal", "Makeup", "Hair"],
    yearsExperience: 15n,
    bio: "Founder & master beautician with 15+ years transforming brides and clients. Internationally trained with a passion for bringing out your natural beauty.",
    isActive: true,
  },
  {
    id: 2n,
    name: "Preethi Nair",
    specializations: ["Facial", "Skin Care", "Eyebrows"],
    yearsExperience: 8n,
    bio: "Certified skin specialist offering luxurious facials and advanced skin treatments. Known for her gentle touch and visible results.",
    isActive: true,
  },
  {
    id: 3n,
    name: "Rekha Joshi",
    specializations: ["Hair", "Colour", "Styling"],
    yearsExperience: 10n,
    bio: "Expert hair stylist and colourist. Creates stunning styles from everyday looks to elaborate bridal updos.",
    isActive: true,
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    text: "Absolutely loved my bridal look! Sangeeta is incredibly talented and made me feel like a queen on my special day.",
    rating: 5,
  },
  {
    name: "Anita Patel",
    text: "The luxury facial left my skin glowing for weeks. Best beauty studio in the city — highly recommend!",
    rating: 5,
  },
  {
    name: "Kavya Reddy",
    text: "Professional, punctual, and perfectionists. My go-to studio for all beauty needs. Never disappointed!",
    rating: 5,
  },
];

const categoryLabel: Record<string, string> = {
  makeup: "Makeup",
  skin: "Skin Care",
  hair: "Hair",
  nails: "Nails",
  bridal: "Bridal",
  waxing: "Waxing",
  eyebrows: "Eyebrows",
  other: "Other",
};

function ServiceCardSkeleton() {
  return (
    <Card className="border-border h-full">
      <CardContent className="p-5 space-y-3">
        <Skeleton className="h-5 w-16 rounded-full" />
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <div className="flex justify-between pt-2">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-4 w-14" />
        </div>
      </CardContent>
    </Card>
  );
}

function BeauticianCardSkeleton() {
  return (
    <Card className="border-border">
      <CardContent className="p-6 flex flex-col items-center gap-3">
        <Skeleton className="size-16 rounded-full" />
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
      </CardContent>
    </Card>
  );
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const price = Number(service.basePrice);
  const duration = Number(service.durationMinutes);
  const category =
    typeof service.category === "string"
      ? service.category
      : Object.keys(service.category)[0];
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
    >
      <Card
        className="group hover:shadow-luxury transition-smooth cursor-pointer border-border h-full"
        data-ocid={`home.service.item.${index + 1}`}
      >
        <CardContent className="p-5">
          <Badge
            variant="outline"
            className="mb-3 text-xs font-body text-muted-foreground"
          >
            {categoryLabel[category] ?? category}
          </Badge>
          <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-200">
            {service.name}
          </h3>
          <p className="text-sm text-muted-foreground font-body mb-4 line-clamp-2">
            {service.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="font-display text-primary font-semibold">
              ₹{price.toLocaleString("en-IN")}
            </span>
            <span className="text-xs text-muted-foreground font-body flex items-center gap-1">
              <Clock className="size-3" />
              {duration} min
            </span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function BeauticianCard({ b, index }: { b: Beautician; index: number }) {
  const initials = b.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Card
        className="border-border h-full"
        data-ocid={`home.team.item.${index + 1}`}
      >
        <CardContent className="p-6 flex flex-col items-center text-center">
          <div className="size-16 rounded-full bg-primary/15 flex items-center justify-center mb-3 border border-primary/30">
            <span className="font-display text-xl font-semibold text-primary">
              {initials}
            </span>
          </div>
          <h3 className="font-display text-base font-semibold text-foreground mb-1">
            {b.name}
          </h3>
          <p className="text-xs text-primary font-body mb-2">
            {Number(b.yearsExperience)}+ years experience
          </p>
          <div className="flex flex-wrap gap-1 justify-center mb-3">
            {b.specializations.slice(0, 3).map((s) => (
              <Badge
                key={s}
                variant="outline"
                className="text-xs font-body border-primary/30 text-primary"
              >
                {s}
              </Badge>
            ))}
          </div>
          <p className="text-xs text-muted-foreground font-body leading-relaxed line-clamp-3">
            {b.bio}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

interface LeadFormState {
  name: string;
  email: string;
  phone: string;
  serviceInterest: string;
  message: string;
}

function LeadCaptureForm({ services }: { services: Service[] }) {
  const [form, setForm] = useState<LeadFormState>({
    name: "",
    email: "",
    phone: "",
    serviceInterest: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const submitLead = useSubmitLead();

  function handleChange(field: keyof LeadFormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Please fill in your name and phone number.");
      return;
    }
    try {
      await submitLead.mutateAsync(form);
      setSubmitted(true);
      toast.success("We'll be in touch soon!");
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-12 text-center gap-4"
        data-ocid="home.lead_form.success_state"
      >
        <CheckCircle2 className="size-14 text-primary" />
        <h3 className="font-display text-2xl font-semibold text-foreground">
          Thank you!
        </h3>
        <p className="text-muted-foreground font-body max-w-xs">
          We've received your enquiry and will reach out within 24 hours.
        </p>
        <Button
          variant="outline"
          onClick={() => {
            setSubmitted(false);
            setForm({
              name: "",
              email: "",
              phone: "",
              serviceInterest: "",
              message: "",
            });
          }}
          className="font-body"
          data-ocid="home.lead_form.reset_button"
        >
          Send Another Message
        </Button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
      data-ocid="home.lead_form"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="lead-name" className="font-body text-sm">
            Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="lead-name"
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className="font-body"
            data-ocid="home.lead_form.name_input"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="lead-phone" className="font-body text-sm">
            Phone <span className="text-destructive">*</span>
          </Label>
          <Input
            id="lead-phone"
            type="tel"
            placeholder="+91 98765 43210"
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            className="font-body"
            data-ocid="home.lead_form.phone_input"
            required
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="lead-email" className="font-body text-sm">
          Email
        </Label>
        <Input
          id="lead-email"
          type="email"
          placeholder="your@email.com"
          value={form.email}
          onChange={(e) => handleChange("email", e.target.value)}
          className="font-body"
          data-ocid="home.lead_form.email_input"
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="lead-service" className="font-body text-sm">
          Service of Interest
        </Label>
        <Select
          value={form.serviceInterest}
          onValueChange={(v) => handleChange("serviceInterest", v)}
        >
          <SelectTrigger
            id="lead-service"
            className="font-body"
            data-ocid="home.lead_form.service_select"
          >
            <SelectValue placeholder="Select a service..." />
          </SelectTrigger>
          <SelectContent>
            {services.length > 0
              ? services.map((s) => (
                  <SelectItem
                    key={String(s.id)}
                    value={s.name}
                    className="font-body"
                  >
                    {s.name}
                  </SelectItem>
                ))
              : staticServices.map((s) => (
                  <SelectItem key={s.id} value={s.name} className="font-body">
                    {s.name}
                  </SelectItem>
                ))}
            <SelectItem value="Other" className="font-body">
              Other
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="lead-message" className="font-body text-sm">
          Message
        </Label>
        <Textarea
          id="lead-message"
          placeholder="Tell us about the occasion, date, or any special requests..."
          value={form.message}
          onChange={(e) => handleChange("message", e.target.value)}
          className="font-body resize-none"
          rows={3}
          data-ocid="home.lead_form.message_input"
        />
      </div>
      <Button
        type="submit"
        size="lg"
        className="w-full font-body text-base"
        disabled={submitLead.isPending}
        data-ocid="home.lead_form.submit_button"
      >
        {submitLead.isPending ? "Sending..." : "Get in Touch"}
        {!submitLead.isPending && <ArrowRight className="size-4" />}
      </Button>
    </form>
  );
}

export default function Home() {
  const { data: beauticians, isLoading: loadingBeauticians } =
    useActiveBeauticians();
  const { data: services, isLoading: loadingServices } = useActiveServices();

  const displayBeauticians: Beautician[] =
    beauticians && beauticians.length > 0
      ? beauticians.slice(0, 3)
      : staticBeauticians;
  const displayServices: Service[] =
    services && services.length > 0
      ? services.slice(0, 4)
      : (staticServices as unknown as Service[]);

  return (
    <Layout>
      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden bg-card"
        data-ocid="home.hero_section"
      >
        <div className="container flex flex-col md:flex-row items-center gap-8 py-16 md:py-24">
          <motion.div
            className="flex-1 text-center md:text-left"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge
              variant="outline"
              className="mb-4 text-primary border-primary/40 font-body"
            >
              <Sparkles className="size-3 mr-1" /> Premium Beauty Studio
            </Badge>
            <h1 className="font-display text-4xl md:text-6xl font-semibold text-foreground leading-tight mb-2">
              Sangeeta Glow Studio
            </h1>
            <p className="font-display text-2xl md:text-3xl text-primary mb-4">
              Enhancing Beauty.
              <br />
              <span className="text-gradient-primary">Empowering You.</span>
            </p>
            <p className="text-muted-foreground font-body text-lg leading-relaxed mb-8 max-w-lg">
              Experience world-class beauty treatments by Sangeeta Kareli and
              her team of expert beauticians. Your glow is our mission.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <Button
                size="lg"
                asChild
                className="font-body text-base px-8"
                data-ocid="home.book_cta"
              >
                <Link to="/book">
                  Book an Appointment <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="font-body text-base"
                data-ocid="home.contact_hero_cta"
              >
                <a href="#contact">Get in Touch</a>
              </Button>
            </div>
            <div className="flex items-center gap-6 mt-8 justify-center md:justify-start">
              {[
                { val: "500+", label: "Happy Clients" },
                { val: "15+", label: "Years Experience" },
                { val: "4.9\u2605", label: "Average Rating" },
              ].map(({ val, label }, i) => (
                <div key={label} className="flex items-center gap-6">
                  {i > 0 && <div className="w-px h-10 bg-border" />}
                  <div className="text-center">
                    <div className="font-display text-2xl font-semibold text-foreground">
                      {val}
                    </div>
                    <div className="text-xs text-muted-foreground font-body">
                      {label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            className="flex-1 w-full max-w-lg"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-luxury aspect-[4/3]">
              <img
                src="/assets/generated/hero-banner.dim_1200x600.jpg"
                alt="Sangeeta Glow Studio – Premium Beauty"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Trust bar ── */}
      <section className="bg-primary/8 border-y border-primary/20">
        <div className="container py-4">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 text-sm font-body text-muted-foreground">
            {[
              { icon: Shield, text: "Certified Professionals" },
              { icon: Star, text: "4.9 Rated Studio" },
              { icon: Clock, text: "Flexible Scheduling" },
              { icon: Phone, text: "Easy Booking" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2">
                <Icon className="size-4 text-primary" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section
        className="bg-background py-16"
        data-ocid="home.services_section"
      >
        <div className="container">
          <div className="text-center mb-10">
            <Badge
              variant="outline"
              className="mb-3 text-primary border-primary/40 font-body"
            >
              Our Services
            </Badge>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-3">
              Beauty Treatments
            </h2>
            <p className="text-muted-foreground font-body max-w-md mx-auto">
              From everyday glam to bridal perfection — we offer a full suite of
              premium services.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loadingServices
              ? Array.from({ length: 4 }, (_, i) => (
                  <ServiceCardSkeleton key={`skel-${i + 1}`} />
                ))
              : displayServices.map((service, i) => (
                  <ServiceCard
                    key={String(service.id)}
                    service={service}
                    index={i}
                  />
                ))}
          </div>
          <div className="text-center mt-8">
            <Button
              variant="outline"
              asChild
              className="font-body"
              data-ocid="home.view_all_services"
            >
              <Link to="/services">
                View All Services <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section
        className="bg-muted/30 py-16 border-y border-border"
        data-ocid="home.team_section"
      >
        <div className="container">
          <div className="text-center mb-10">
            <Badge
              variant="outline"
              className="mb-3 text-primary border-primary/40 font-body"
            >
              Our Team
            </Badge>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-3">
              Meet Our Experts
            </h2>
            <p className="text-muted-foreground font-body max-w-md mx-auto">
              Highly experienced, certified beauticians committed to your
              transformation.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {loadingBeauticians
              ? Array.from({ length: 3 }, (_, i) => (
                  <BeauticianCardSkeleton key={`bskel-${i + 1}`} />
                ))
              : displayBeauticians.map((b, i) => (
                  <BeauticianCard key={String(b.id)} b={b} index={i} />
                ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section
        className="bg-background py-16"
        data-ocid="home.testimonials_section"
      >
        <div className="container">
          <div className="text-center mb-10">
            <Badge
              variant="outline"
              className="mb-3 text-primary border-primary/40 font-body"
            >
              Client Love
            </Badge>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
              What Our Clients Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card
                  className="border-border h-full"
                  data-ocid={`home.testimonial.item.${i + 1}`}
                >
                  <CardContent className="p-6">
                    <div className="flex gap-0.5 mb-3">
                      {Array.from({ length: t.rating }, (_, j) => (
                        <Star
                          key={`star-${t.name}-${j}`}
                          className="size-4 fill-primary text-primary"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground font-body italic leading-relaxed mb-4">
                      "{t.text}"
                    </p>
                    <p className="font-display text-sm font-semibold text-foreground">
                      {t.name}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact / Lead Form + Studio Info ── */}
      <section
        id="contact"
        className="bg-muted/30 border-t border-border py-16"
        data-ocid="home.contact_section"
      >
        <div className="container">
          <div className="text-center mb-12">
            <Badge
              variant="outline"
              className="mb-3 text-primary border-primary/40 font-body"
            >
              Get in Touch
            </Badge>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-3">
              Book Your Glow
            </h2>
            <p className="text-muted-foreground font-body max-w-md mx-auto">
              Leave your details and we'll reach out to plan your perfect beauty
              experience.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Lead form */}
            <Card className="border-border shadow-elegant">
              <CardContent className="p-6 md:p-8">
                <h3 className="font-display text-xl font-semibold text-foreground mb-6">
                  Send Enquiry
                </h3>
                <LeadCaptureForm services={services ?? []} />
              </CardContent>
            </Card>

            {/* Studio Info */}
            <div className="space-y-8" data-ocid="home.studio_info_section">
              <div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                  Studio Information
                </h3>
                <div className="space-y-4">
                  <div className="flex gap-3 items-start">
                    <MapPin className="size-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-body text-sm font-medium text-foreground">
                        Our Location
                      </p>
                      <p className="font-body text-sm text-muted-foreground">
                        Sangeeta Glow Studio, MG Road,
                        <br />
                        Bengaluru, Karnataka 560001
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <Phone className="size-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-body text-sm font-medium text-foreground">
                        Call Us
                      </p>
                      <a
                        href="tel:+919876543210"
                        className="font-body text-sm text-primary hover:underline"
                      >
                        +91 98765 43210
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <Mail className="size-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-body text-sm font-medium text-foreground">
                        Email Us
                      </p>
                      <a
                        href="mailto:hello@sangeetaglowstudio.com"
                        className="font-body text-sm text-primary hover:underline"
                      >
                        hello@sangeetaglowstudio.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-foreground mb-3">
                  Business Hours
                </h4>
                <div className="space-y-2 font-body text-sm">
                  {[
                    { day: "Monday – Friday", hours: "9:00 AM – 7:00 PM" },
                    { day: "Saturday", hours: "8:00 AM – 8:00 PM" },
                    { day: "Sunday", hours: "10:00 AM – 5:00 PM" },
                  ].map(({ day, hours }) => (
                    <div key={day} className="flex justify-between">
                      <span className="text-muted-foreground">{day}</span>
                      <span className="text-foreground font-medium">
                        {hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-foreground mb-3">
                  Follow Us
                </h4>
                <div className="flex gap-3">
                  <a
                    href="https://instagram.com/sangeetaglowstudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="size-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-200"
                    data-ocid="home.social_instagram"
                  >
                    <Instagram className="size-4" />
                  </a>
                  <a
                    href="https://facebook.com/sangeetaglowstudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="size-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-200"
                    data-ocid="home.social_facebook"
                  >
                    <Facebook className="size-4" />
                  </a>
                  <a
                    href="https://youtube.com/@sangeetaglowstudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="size-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-200"
                    data-ocid="home.social_youtube"
                  >
                    <Youtube className="size-4" />
                  </a>
                </div>
              </div>

              <div className="pt-4">
                <Button
                  size="lg"
                  asChild
                  className="w-full font-body text-base"
                  data-ocid="home.bottom_book_cta"
                >
                  <Link to="/book">
                    Book Appointment Now <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
