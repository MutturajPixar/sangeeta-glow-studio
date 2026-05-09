import { r as reactExports, j as jsxRuntimeExports, L as Layout, B as Button, a as Link } from "./index-poeFyffU.js";
import { B as Badge, C as Card, a as CardContent } from "./card-DxCJEqt4.js";
import { m as motion } from "./proxy-Cec2Kny1.js";
import { C as Clock } from "./clock-CQZKFy2H.js";
import { A as ArrowRight } from "./arrow-right-oXUYZO_Y.js";
const allServices = [
  {
    id: "bridal-full",
    name: "Full Bridal Package",
    desc: "Makeup, hair, pre-bridal treatments — complete transformation for your wedding day.",
    price: 15e3,
    duration: 300,
    category: "bridal"
  },
  {
    id: "bridal-makeup",
    name: "Bridal Makeup Only",
    desc: "Airbrush or HD makeup for the bride, including trial session.",
    price: 8e3,
    duration: 180,
    category: "bridal"
  },
  {
    id: "facial-luxury",
    name: "Luxury Signature Facial",
    desc: "Premium anti-aging facial with deep cleanse, serums, and massage.",
    price: 2500,
    duration: 75,
    category: "facial"
  },
  {
    id: "facial-basic",
    name: "Cleanse & Glow Facial",
    desc: "Classic deep cleansing facial for fresh, clear skin.",
    price: 1200,
    duration: 45,
    category: "facial"
  },
  {
    id: "hair-cut",
    name: "Haircut & Styling",
    desc: "Expert cut and blow-dry finish by professional stylists.",
    price: 700,
    duration: 60,
    category: "hair"
  },
  {
    id: "hair-colour",
    name: "Hair Colouring",
    desc: "Full colour, highlights, balayage — all major techniques available.",
    price: 3e3,
    duration: 120,
    category: "hair"
  },
  {
    id: "hair-keratin",
    name: "Keratin Treatment",
    desc: "Frizz-free, salon-smooth hair for up to 6 months.",
    price: 5e3,
    duration: 180,
    category: "hair"
  },
  {
    id: "party-makeup",
    name: "Party Makeup",
    desc: "Full face glam for events, functions, and celebrations.",
    price: 3500,
    duration: 90,
    category: "makeup"
  },
  {
    id: "engagement",
    name: "Engagement Makeup",
    desc: "Stunning engagement look with long-lasting HD products.",
    price: 5e3,
    duration: 120,
    category: "makeup"
  },
  {
    id: "nails-gel",
    name: "Gel Nail Extensions",
    desc: "Long-lasting gel extensions with your choice of art.",
    price: 1200,
    duration: 75,
    category: "nails"
  },
  {
    id: "nails-art",
    name: "Nail Art",
    desc: "Creative nail art designs on natural or extension nails.",
    price: 800,
    duration: 60,
    category: "nails"
  },
  {
    id: "eyebrows",
    name: "Eyebrow Threading & Tinting",
    desc: "Perfect brow shape and tint to frame your face beautifully.",
    price: 400,
    duration: 30,
    category: "eyebrows"
  },
  {
    id: "lash",
    name: "Lash Extensions",
    desc: "Natural to dramatic lash sets for your perfect eye look.",
    price: 2e3,
    duration: 90,
    category: "eyebrows"
  },
  {
    id: "wax-full",
    name: "Full Body Waxing",
    desc: "Smooth, gentle full body wax with premium wax products.",
    price: 1500,
    duration: 90,
    category: "waxing"
  },
  {
    id: "wax-half",
    name: "Half Leg Waxing",
    desc: "Quick and thorough lower leg wax.",
    price: 500,
    duration: 30,
    category: "waxing"
  }
];
const categories = [
  { key: "all", label: "All Services" },
  { key: "bridal", label: "Bridal" },
  { key: "facial", label: "Facial" },
  { key: "hair", label: "Hair" },
  { key: "makeup", label: "Makeup" },
  { key: "nails", label: "Nails" },
  { key: "eyebrows", label: "Eyebrows & Lash" },
  { key: "waxing", label: "Waxing" }
];
function Services() {
  const [activeCategory, setActiveCategory] = reactExports.useState(
    "all"
  );
  const filtered = activeCategory === "all" ? allServices : allServices.filter((s) => s.category === activeCategory);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-card border-b border-border py-12",
        "data-ocid": "services.header_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "mb-3 text-primary border-primary/40 font-body",
              children: "Our Menu"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl md:text-5xl font-semibold text-foreground mb-3", children: "Beauty Services" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body max-w-lg mx-auto", children: "Explore our full range of professional beauty treatments curated by Sangeeta Kareli and her expert team." })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background sticky top-16 z-10 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container py-3 overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 min-w-max", children: categories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => setActiveCategory(cat.key),
        className: `px-4 py-1.5 rounded-full text-sm font-body transition-smooth whitespace-nowrap ${activeCategory === cat.key ? "bg-primary text-primary-foreground" : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"}`,
        "data-ocid": `services.filter.${cat.key}`,
        children: cat.label
      },
      cat.key
    )) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-background py-12",
        "data-ocid": "services.list_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: filtered.map((service, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: i * 0.04 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Card,
              {
                className: "group hover:shadow-luxury transition-smooth h-full border-border",
                "data-ocid": `services.service.item.${i + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 flex flex-col h-full", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        variant: "outline",
                        className: "text-xs font-body text-muted-foreground capitalize",
                        children: service.category
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground font-body", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "size-3" }),
                      service.duration,
                      " min"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-200", children: service.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body mb-4 flex-1", children: service.desc }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-auto", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-xl text-primary font-semibold", children: [
                      "₹",
                      service.price.toLocaleString()
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        size: "sm",
                        asChild: true,
                        className: "font-body",
                        "data-ocid": `services.book.item.${i + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/book", children: [
                          "Book ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-3" })
                        ] })
                      }
                    )
                  ] })
                ] })
              }
            )
          },
          service.id
        )) }) })
      }
    )
  ] });
}
export {
  Services as default
};
