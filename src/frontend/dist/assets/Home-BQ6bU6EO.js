import { c as createLucideIcon, j as jsxRuntimeExports, L as Layout, S as Sparkles, B as Button, a as Link, P as Phone, M as MapPin, b as Mail, I as Instagram, F as Facebook, r as reactExports, u as ue } from "./index-poeFyffU.js";
import { B as Badge, C as Card, a as CardContent } from "./card-DxCJEqt4.js";
import { S as Skeleton, L as Label, I as Input } from "./skeleton-BrZ5faqY.js";
import { u as useActiveBeauticians, a as useActiveServices, b as useSubmitLead, S as Select, c as SelectTrigger, d as SelectValue, e as SelectContent, f as SelectItem, T as Textarea } from "./useQueries-Cjoq8elW.js";
import { m as motion } from "./proxy-Cec2Kny1.js";
import { A as ArrowRight } from "./arrow-right-oXUYZO_Y.js";
import { S as Star } from "./star-NRtJ7Mus.js";
import { C as Clock } from "./clock-CQZKFy2H.js";
import "./Combination-BcpThRnE.js";
import "./backend-JiAt-XY9.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",
      key: "1q2vi4"
    }
  ],
  ["path", { d: "m10 15 5-3-5-3z", key: "1jp15x" }]
];
const Youtube = createLucideIcon("youtube", __iconNode);
const staticServices = [
  {
    id: "1",
    name: "Bridal Makeup",
    description: "Full bridal transformation for your special day",
    basePrice: 8000n,
    durationMinutes: 180n,
    category: "makeup",
    isActive: true,
    depositPercent: 30n
  },
  {
    id: "2",
    name: "Luxury Facial",
    description: "Deep cleanse & rejuvenation with premium products",
    basePrice: 2500n,
    durationMinutes: 60n,
    category: "skin",
    isActive: true,
    depositPercent: 30n
  },
  {
    id: "3",
    name: "Hair Styling",
    description: "Cut, colour, and styling by expert stylists",
    basePrice: 1500n,
    durationMinutes: 90n,
    category: "hair",
    isActive: true,
    depositPercent: 30n
  },
  {
    id: "4",
    name: "Nail Art",
    description: "Creative nail art and long-lasting gel extensions",
    basePrice: 800n,
    durationMinutes: 60n,
    category: "nails",
    isActive: true,
    depositPercent: 30n
  }
];
const staticBeauticians = [
  {
    id: 1n,
    name: "Sangeeta Kareli",
    specializations: ["Bridal", "Makeup", "Hair"],
    yearsExperience: 15n,
    bio: "Founder & master beautician with 15+ years transforming brides and clients. Internationally trained with a passion for bringing out your natural beauty.",
    isActive: true
  },
  {
    id: 2n,
    name: "Preethi Nair",
    specializations: ["Facial", "Skin Care", "Eyebrows"],
    yearsExperience: 8n,
    bio: "Certified skin specialist offering luxurious facials and advanced skin treatments. Known for her gentle touch and visible results.",
    isActive: true
  },
  {
    id: 3n,
    name: "Rekha Joshi",
    specializations: ["Hair", "Colour", "Styling"],
    yearsExperience: 10n,
    bio: "Expert hair stylist and colourist. Creates stunning styles from everyday looks to elaborate bridal updos.",
    isActive: true
  }
];
const testimonials = [
  {
    name: "Priya Sharma",
    text: "Absolutely loved my bridal look! Sangeeta is incredibly talented and made me feel like a queen on my special day.",
    rating: 5
  },
  {
    name: "Anita Patel",
    text: "The luxury facial left my skin glowing for weeks. Best beauty studio in the city — highly recommend!",
    rating: 5
  },
  {
    name: "Kavya Reddy",
    text: "Professional, punctual, and perfectionists. My go-to studio for all beauty needs. Never disappointed!",
    rating: 5
  }
];
const categoryLabel = {
  makeup: "Makeup",
  skin: "Skin Care",
  hair: "Hair",
  nails: "Nails",
  bridal: "Bridal",
  waxing: "Waxing",
  eyebrows: "Eyebrows",
  other: "Other"
};
function ServiceCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border h-full", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 rounded-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-3/4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-2/3" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between pt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-14" })
    ] })
  ] }) });
}
function BeauticianCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 flex flex-col items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "size-16 rounded-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-32" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-2/3" })
  ] }) });
}
function ServiceCard({ service, index }) {
  const price = Number(service.basePrice);
  const duration = Number(service.durationMinutes);
  const category = typeof service.category === "string" ? service.category : Object.keys(service.category)[0];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { delay: index * 0.08 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          className: "group hover:shadow-luxury transition-smooth cursor-pointer border-border h-full",
          "data-ocid": `home.service.item.${index + 1}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "mb-3 text-xs font-body text-muted-foreground",
                children: categoryLabel[category] ?? category
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-200", children: service.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body mb-4 line-clamp-2", children: service.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-primary font-semibold", children: [
                "₹",
                price.toLocaleString("en-IN")
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-body flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "size-3" }),
                duration,
                " min"
              ] })
            ] })
          ] })
        }
      )
    }
  );
}
function BeauticianCard({ b, index }) {
  const initials = b.name.split(" ").map((n) => n[0]).join("").slice(0, 2);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { delay: index * 0.1 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          className: "border-border h-full",
          "data-ocid": `home.team.item.${index + 1}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 flex flex-col items-center text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-16 rounded-full bg-primary/15 flex items-center justify-center mb-3 border border-primary/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-xl font-semibold text-primary", children: initials }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold text-foreground mb-1", children: b.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-primary font-body mb-2", children: [
              Number(b.yearsExperience),
              "+ years experience"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1 justify-center mb-3", children: b.specializations.slice(0, 3).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "text-xs font-body border-primary/30 text-primary",
                children: s
              },
              s
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body leading-relaxed line-clamp-3", children: b.bio })
          ] })
        }
      )
    }
  );
}
function LeadCaptureForm({ services }) {
  const [form, setForm] = reactExports.useState({
    name: "",
    email: "",
    phone: "",
    serviceInterest: "",
    message: ""
  });
  const [submitted, setSubmitted] = reactExports.useState(false);
  const submitLead = useSubmitLead();
  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      ue.error("Please fill in your name and phone number.");
      return;
    }
    try {
      await submitLead.mutateAsync(form);
      setSubmitted(true);
      ue.success("We'll be in touch soon!");
    } catch {
      ue.error("Something went wrong. Please try again.");
    }
  }
  if (submitted) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.95 },
        animate: { opacity: 1, scale: 1 },
        className: "flex flex-col items-center justify-center py-12 text-center gap-4",
        "data-ocid": "home.lead_form.success_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-14 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl font-semibold text-foreground", children: "Thank you!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body max-w-xs", children: "We've received your enquiry and will reach out within 24 hours." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: () => {
                setSubmitted(false);
                setForm({
                  name: "",
                  email: "",
                  phone: "",
                  serviceInterest: "",
                  message: ""
                });
              },
              className: "font-body",
              "data-ocid": "home.lead_form.reset_button",
              children: "Send Another Message"
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: handleSubmit,
      className: "space-y-4",
      "data-ocid": "home.lead_form",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "lead-name", className: "font-body text-sm", children: [
              "Name ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "lead-name",
                placeholder: "Your full name",
                value: form.name,
                onChange: (e) => handleChange("name", e.target.value),
                className: "font-body",
                "data-ocid": "home.lead_form.name_input",
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "lead-phone", className: "font-body text-sm", children: [
              "Phone ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "lead-phone",
                type: "tel",
                placeholder: "+91 98765 43210",
                value: form.phone,
                onChange: (e) => handleChange("phone", e.target.value),
                className: "font-body",
                "data-ocid": "home.lead_form.phone_input",
                required: true
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "lead-email", className: "font-body text-sm", children: "Email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "lead-email",
              type: "email",
              placeholder: "your@email.com",
              value: form.email,
              onChange: (e) => handleChange("email", e.target.value),
              className: "font-body",
              "data-ocid": "home.lead_form.email_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "lead-service", className: "font-body text-sm", children: "Service of Interest" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: form.serviceInterest,
              onValueChange: (v) => handleChange("serviceInterest", v),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectTrigger,
                  {
                    id: "lead-service",
                    className: "font-body",
                    "data-ocid": "home.lead_form.service_select",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select a service..." })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                  services.length > 0 ? services.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectItem,
                    {
                      value: s.name,
                      className: "font-body",
                      children: s.name
                    },
                    String(s.id)
                  )) : staticServices.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s.name, className: "font-body", children: s.name }, s.id)),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "Other", className: "font-body", children: "Other" })
                ] })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "lead-message", className: "font-body text-sm", children: "Message" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              id: "lead-message",
              placeholder: "Tell us about the occasion, date, or any special requests...",
              value: form.message,
              onChange: (e) => handleChange("message", e.target.value),
              className: "font-body resize-none",
              rows: 3,
              "data-ocid": "home.lead_form.message_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "submit",
            size: "lg",
            className: "w-full font-body text-base",
            disabled: submitLead.isPending,
            "data-ocid": "home.lead_form.submit_button",
            children: [
              submitLead.isPending ? "Sending..." : "Get in Touch",
              !submitLead.isPending && /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-4" })
            ]
          }
        )
      ]
    }
  );
}
function Home() {
  const { data: beauticians, isLoading: loadingBeauticians } = useActiveBeauticians();
  const { data: services, isLoading: loadingServices } = useActiveServices();
  const displayBeauticians = beauticians && beauticians.length > 0 ? beauticians.slice(0, 3) : staticBeauticians;
  const displayServices = services && services.length > 0 ? services.slice(0, 4) : staticServices;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "relative overflow-hidden bg-card",
        "data-ocid": "home.hero_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container flex flex-col md:flex-row items-center gap-8 py-16 md:py-24", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "flex-1 text-center md:text-left",
              initial: { opacity: 0, x: -24 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.6 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    variant: "outline",
                    className: "mb-4 text-primary border-primary/40 font-body",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "size-3 mr-1" }),
                      " Premium Beauty Studio"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl md:text-6xl font-semibold text-foreground leading-tight mb-2", children: "Sangeeta Glow Studio" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display text-2xl md:text-3xl text-primary mb-4", children: [
                  "Enhancing Beauty.",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-primary", children: "Empowering You." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-lg leading-relaxed mb-8 max-w-lg", children: "Experience world-class beauty treatments by Sangeeta Kareli and her team of expert beauticians. Your glow is our mission." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 justify-center md:justify-start", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "lg",
                      asChild: true,
                      className: "font-body text-base px-8",
                      "data-ocid": "home.book_cta",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/book", children: [
                        "Book an Appointment ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-4" })
                      ] })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "lg",
                      variant: "outline",
                      asChild: true,
                      className: "font-body text-base",
                      "data-ocid": "home.contact_hero_cta",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#contact", children: "Get in Touch" })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-6 mt-8 justify-center md:justify-start", children: [
                  { val: "500+", label: "Happy Clients" },
                  { val: "15+", label: "Years Experience" },
                  { val: "4.9★", label: "Average Rating" }
                ].map(({ val, label }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6", children: [
                  i > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-10 bg-border" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl font-semibold text-foreground", children: val }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground font-body", children: label })
                  ] })
                ] }, label)) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "flex-1 w-full max-w-lg",
              initial: { opacity: 0, scale: 0.95 },
              animate: { opacity: 1, scale: 1 },
              transition: { duration: 0.7, delay: 0.2 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-2xl overflow-hidden shadow-luxury aspect-[4/3]", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: "/assets/generated/hero-banner.dim_1200x600.jpg",
                    alt: "Sangeeta Glow Studio – Premium Beauty",
                    className: "w-full h-full object-cover"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" })
              ] })
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-primary/8 border-y border-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center justify-center gap-6 md:gap-12 text-sm font-body text-muted-foreground", children: [
      { icon: Shield, text: "Certified Professionals" },
      { icon: Star, text: "4.9 Rated Studio" },
      { icon: Clock, text: "Flexible Scheduling" },
      { icon: Phone, text: "Easy Booking" }
    ].map(({ icon: Icon, text }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-4 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: text })
    ] }, text)) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-background py-16",
        "data-ocid": "home.services_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "mb-3 text-primary border-primary/40 font-body",
                children: "Our Services"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-semibold text-foreground mb-3", children: "Beauty Treatments" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body max-w-md mx-auto", children: "From everyday glam to bridal perfection — we offer a full suite of premium services." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6", children: loadingServices ? Array.from({ length: 4 }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ServiceCardSkeleton, {}, `skel-${i + 1}`)) : displayServices.map((service, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ServiceCard,
            {
              service,
              index: i
            },
            String(service.id)
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              asChild: true,
              className: "font-body",
              "data-ocid": "home.view_all_services",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/services", children: [
                "View All Services ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-4" })
              ] })
            }
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-muted/30 py-16 border-y border-border",
        "data-ocid": "home.team_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "mb-3 text-primary border-primary/40 font-body",
                children: "Our Team"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-semibold text-foreground mb-3", children: "Meet Our Experts" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body max-w-md mx-auto", children: "Highly experienced, certified beauticians committed to your transformation." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto", children: loadingBeauticians ? Array.from({ length: 3 }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(BeauticianCardSkeleton, {}, `bskel-${i + 1}`)) : displayBeauticians.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(BeauticianCard, { b, index: i }, String(b.id))) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-background py-16",
        "data-ocid": "home.testimonials_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "mb-3 text-primary border-primary/40 font-body",
                children: "Client Love"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-semibold text-foreground", children: "What Our Clients Say" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: testimonials.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.1 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Card,
                {
                  className: "border-border h-full",
                  "data-ocid": `home.testimonial.item.${i + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5 mb-3", children: Array.from({ length: t.rating }, (_, j) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Star,
                      {
                        className: "size-4 fill-primary text-primary"
                      },
                      `star-${t.name}-${j}`
                    )) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground font-body italic leading-relaxed mb-4", children: [
                      '"',
                      t.text,
                      '"'
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm font-semibold text-foreground", children: t.name })
                  ] })
                }
              )
            },
            t.name
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "contact",
        className: "bg-muted/30 border-t border-border py-16",
        "data-ocid": "home.contact_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "mb-3 text-primary border-primary/40 font-body",
                children: "Get in Touch"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-semibold text-foreground mb-3", children: "Book Your Glow" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body max-w-md mx-auto", children: "Leave your details and we'll reach out to plan your perfect beauty experience." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border shadow-elegant", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 md:p-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold text-foreground mb-6", children: "Send Enquiry" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(LeadCaptureForm, { services: services ?? [] })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", "data-ocid": "home.studio_info_section", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold text-foreground mb-4", children: "Studio Information" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 items-start", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "size-5 text-primary mt-0.5 shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm font-medium text-foreground", children: "Our Location" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-sm text-muted-foreground", children: [
                        "Sangeeta Glow Studio, MG Road,",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                        "Bengaluru, Karnataka 560001"
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 items-start", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "size-5 text-primary mt-0.5 shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm font-medium text-foreground", children: "Call Us" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "a",
                        {
                          href: "tel:+919876543210",
                          className: "font-body text-sm text-primary hover:underline",
                          children: "+91 98765 43210"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 items-start", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "size-5 text-primary mt-0.5 shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm font-medium text-foreground", children: "Email Us" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "a",
                        {
                          href: "mailto:hello@sangeetaglowstudio.com",
                          className: "font-body text-sm text-primary hover:underline",
                          children: "hello@sangeetaglowstudio.com"
                        }
                      )
                    ] })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-base font-semibold text-foreground mb-3", children: "Business Hours" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 font-body text-sm", children: [
                  { day: "Monday – Friday", hours: "9:00 AM – 7:00 PM" },
                  { day: "Saturday", hours: "8:00 AM – 8:00 PM" },
                  { day: "Sunday", hours: "10:00 AM – 5:00 PM" }
                ].map(({ day, hours }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: day }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: hours })
                ] }, day)) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-base font-semibold text-foreground mb-3", children: "Follow Us" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: "https://instagram.com/sangeetaglowstudio",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "aria-label": "Instagram",
                      className: "size-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-200",
                      "data-ocid": "home.social_instagram",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { className: "size-4" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: "https://facebook.com/sangeetaglowstudio",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "aria-label": "Facebook",
                      className: "size-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-200",
                      "data-ocid": "home.social_facebook",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facebook, { className: "size-4" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: "https://youtube.com/@sangeetaglowstudio",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "aria-label": "YouTube",
                      className: "size-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-200",
                      "data-ocid": "home.social_youtube",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Youtube, { className: "size-4" })
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "lg",
                  asChild: true,
                  className: "w-full font-body text-base",
                  "data-ocid": "home.bottom_book_cta",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/book", children: [
                    "Book Appointment Now ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-4" })
                  ] })
                }
              ) })
            ] })
          ] })
        ] })
      }
    )
  ] });
}
export {
  Home as default
};
