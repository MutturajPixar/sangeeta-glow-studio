import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { ServiceCategory } from "@/types";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const allServices = [
  {
    id: "bridal-full",
    name: "Full Bridal Package",
    desc: "Makeup, hair, pre-bridal treatments — complete transformation for your wedding day.",
    price: 15000,
    duration: 300,
    category: "bridal" as ServiceCategory,
  },
  {
    id: "bridal-makeup",
    name: "Bridal Makeup Only",
    desc: "Airbrush or HD makeup for the bride, including trial session.",
    price: 8000,
    duration: 180,
    category: "bridal" as ServiceCategory,
  },
  {
    id: "facial-luxury",
    name: "Luxury Signature Facial",
    desc: "Premium anti-aging facial with deep cleanse, serums, and massage.",
    price: 2500,
    duration: 75,
    category: "facial" as ServiceCategory,
  },
  {
    id: "facial-basic",
    name: "Cleanse & Glow Facial",
    desc: "Classic deep cleansing facial for fresh, clear skin.",
    price: 1200,
    duration: 45,
    category: "facial" as ServiceCategory,
  },
  {
    id: "hair-cut",
    name: "Haircut & Styling",
    desc: "Expert cut and blow-dry finish by professional stylists.",
    price: 700,
    duration: 60,
    category: "hair" as ServiceCategory,
  },
  {
    id: "hair-colour",
    name: "Hair Colouring",
    desc: "Full colour, highlights, balayage — all major techniques available.",
    price: 3000,
    duration: 120,
    category: "hair" as ServiceCategory,
  },
  {
    id: "hair-keratin",
    name: "Keratin Treatment",
    desc: "Frizz-free, salon-smooth hair for up to 6 months.",
    price: 5000,
    duration: 180,
    category: "hair" as ServiceCategory,
  },
  {
    id: "party-makeup",
    name: "Party Makeup",
    desc: "Full face glam for events, functions, and celebrations.",
    price: 3500,
    duration: 90,
    category: "makeup" as ServiceCategory,
  },
  {
    id: "engagement",
    name: "Engagement Makeup",
    desc: "Stunning engagement look with long-lasting HD products.",
    price: 5000,
    duration: 120,
    category: "makeup" as ServiceCategory,
  },
  {
    id: "nails-gel",
    name: "Gel Nail Extensions",
    desc: "Long-lasting gel extensions with your choice of art.",
    price: 1200,
    duration: 75,
    category: "nails" as ServiceCategory,
  },
  {
    id: "nails-art",
    name: "Nail Art",
    desc: "Creative nail art designs on natural or extension nails.",
    price: 800,
    duration: 60,
    category: "nails" as ServiceCategory,
  },
  {
    id: "eyebrows",
    name: "Eyebrow Threading & Tinting",
    desc: "Perfect brow shape and tint to frame your face beautifully.",
    price: 400,
    duration: 30,
    category: "eyebrows" as ServiceCategory,
  },
  {
    id: "lash",
    name: "Lash Extensions",
    desc: "Natural to dramatic lash sets for your perfect eye look.",
    price: 2000,
    duration: 90,
    category: "eyebrows" as ServiceCategory,
  },
  {
    id: "wax-full",
    name: "Full Body Waxing",
    desc: "Smooth, gentle full body wax with premium wax products.",
    price: 1500,
    duration: 90,
    category: "waxing" as ServiceCategory,
  },
  {
    id: "wax-half",
    name: "Half Leg Waxing",
    desc: "Quick and thorough lower leg wax.",
    price: 500,
    duration: 30,
    category: "waxing" as ServiceCategory,
  },
];

const categories: { key: "all" | ServiceCategory; label: string }[] = [
  { key: "all", label: "All Services" },
  { key: "bridal", label: "Bridal" },
  { key: "facial", label: "Facial" },
  { key: "hair", label: "Hair" },
  { key: "makeup", label: "Makeup" },
  { key: "nails", label: "Nails" },
  { key: "eyebrows", label: "Eyebrows & Lash" },
  { key: "waxing", label: "Waxing" },
];

export default function Services() {
  const [activeCategory, setActiveCategory] = useState<"all" | ServiceCategory>(
    "all",
  );
  const filtered =
    activeCategory === "all"
      ? allServices
      : allServices.filter((s) => s.category === activeCategory);

  return (
    <Layout>
      {/* Page Header */}
      <section
        className="bg-card border-b border-border py-12"
        data-ocid="services.header_section"
      >
        <div className="container text-center">
          <Badge
            variant="outline"
            className="mb-3 text-primary border-primary/40 font-body"
          >
            Our Menu
          </Badge>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-3">
            Beauty Services
          </h1>
          <p className="text-muted-foreground font-body max-w-lg mx-auto">
            Explore our full range of professional beauty treatments curated by
            Sangeeta Kareli and her expert team.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="bg-background sticky top-16 z-10 border-b border-border">
        <div className="container py-3 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {categories.map((cat) => (
              <button
                type="button"
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-4 py-1.5 rounded-full text-sm font-body transition-smooth whitespace-nowrap ${
                  activeCategory === cat.key
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
                data-ocid={`services.filter.${cat.key}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section
        className="bg-background py-12"
        data-ocid="services.list_section"
      >
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <Card
                  className="group hover:shadow-luxury transition-smooth h-full border-border"
                  data-ocid={`services.service.item.${i + 1}`}
                >
                  <CardContent className="p-5 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-2">
                      <Badge
                        variant="outline"
                        className="text-xs font-body text-muted-foreground capitalize"
                      >
                        {service.category}
                      </Badge>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground font-body">
                        <Clock className="size-3" />
                        {service.duration} min
                      </div>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-200">
                      {service.name}
                    </h3>
                    <p className="text-sm text-muted-foreground font-body mb-4 flex-1">
                      {service.desc}
                    </p>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="font-display text-xl text-primary font-semibold">
                        ₹{service.price.toLocaleString()}
                      </span>
                      <Button
                        size="sm"
                        asChild
                        className="font-body"
                        data-ocid={`services.book.item.${i + 1}`}
                      >
                        <Link to="/book">
                          Book <ArrowRight className="size-3" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
