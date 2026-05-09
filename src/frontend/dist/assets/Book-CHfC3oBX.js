import { c as createLucideIcon, j as jsxRuntimeExports, r as reactExports, L as Layout, B as Button, S as Sparkles, u as ue } from "./index-poeFyffU.js";
import { u as useActor, a as useQuery, b as useMutation, c as createActor } from "./backend-JiAt-XY9.js";
import { B as Badge, C as Card, a as CardContent } from "./card-DxCJEqt4.js";
import { C as Check, S as Skeleton, L as Label, I as Input } from "./skeleton-BrZ5faqY.js";
import { S as Star } from "./star-NRtJ7Mus.js";
import { C as Clock } from "./clock-CQZKFy2H.js";
import { C as CircleCheckBig } from "./circle-check-big-DCRkBhjr.js";
import { A as ArrowRight } from "./arrow-right-oXUYZO_Y.js";
import { U as User, C as Calendar, a as CreditCard } from "./user-Dv2XOdcV.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
  ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
];
const Briefcase = createLucideIcon("briefcase", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
  ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" }]
];
const DollarSign = createLucideIcon("dollar-sign", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode);
const AVATAR_COLORS = [
  "from-rose-300 to-pink-400",
  "from-amber-300 to-orange-400",
  "from-purple-300 to-fuchsia-400",
  "from-teal-300 to-cyan-400",
  "from-indigo-300 to-blue-400"
];
function BeauticianCard({
  beautician,
  isSelected,
  onSelect,
  index
}) {
  const initials = beautician.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
  const gradientClass = AVATAR_COLORS[index % AVATAR_COLORS.length];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: () => onSelect(beautician),
      "data-ocid": `booking.beautician_card.${index}`,
      className: `w-full text-left rounded-xl border-2 p-4 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${isSelected ? "border-primary bg-primary/5 shadow-luxury" : "border-border bg-card hover:border-primary/50 hover:shadow-elegant"}`,
      "aria-pressed": isSelected,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br ${gradientClass} flex items-center justify-center text-white font-bold text-sm font-display`,
              "aria-hidden": "true",
              children: initials
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground font-display", children: beautician.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-smooth ${isSelected ? "bg-primary border-primary" : "border-border"}`,
                  children: isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3 h-3 text-primary-foreground" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-1 mb-2 text-sm text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "w-3.5 h-3.5" }),
                Number(beautician.yearsExperience),
                " yrs exp"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 fill-amber-400 text-amber-400" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: "Expert" })
              ] })
            ] }),
            beautician.specializations.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1", children: beautician.specializations.slice(0, 3).map((spec) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "secondary",
                className: "text-[11px] px-2 py-0 capitalize",
                children: spec
              },
              spec
            )) })
          ] })
        ] }),
        beautician.bio && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs text-muted-foreground line-clamp-2 pl-0", children: beautician.bio })
      ]
    }
  );
}
const STEPS = [
  { number: 1, label: "Service" },
  { number: 2, label: "Schedule" },
  { number: 3, label: "Details" },
  { number: 4, label: "Payment" }
];
function BookingProgress({ currentStep }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full", "data-ocid": "booking.progress", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: STEPS.map((step, index) => {
    const isCompleted = currentStep > step.number;
    const isActive = currentStep === step.number;
    const isLast = index === STEPS.length - 1;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center flex-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-smooth border-2 ${isCompleted ? "bg-primary border-primary text-primary-foreground" : isActive ? "bg-primary/10 border-primary text-primary" : "bg-muted border-border text-muted-foreground"}`,
            "data-ocid": `booking.step.${step.number}`,
            children: isCompleted ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: step.number })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `text-xs font-medium hidden sm:block ${isActive ? "text-primary" : isCompleted ? "text-foreground" : "text-muted-foreground"}`,
            children: step.label
          }
        )
      ] }),
      !isLast && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `h-0.5 flex-1 mx-2 transition-smooth ${isCompleted ? "bg-primary" : "bg-border"}`
        }
      )
    ] }, step.number);
  }) }) });
}
const CATEGORY_COLORS = {
  hair: "bg-amber-100 text-amber-800 border-amber-200",
  skin: "bg-rose-100 text-rose-800 border-rose-200",
  nails: "bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200",
  makeup: "bg-pink-100 text-pink-800 border-pink-200"
};
function ServiceCard({
  service,
  isSelected,
  onSelect,
  index
}) {
  const priceInDollars = Number(service.basePrice) / 100;
  const categoryKey = String(service.category);
  const badgeClass = CATEGORY_COLORS[categoryKey] ?? "bg-muted text-foreground border-border";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick: () => onSelect(service),
      "data-ocid": `booking.service_card.${index}`,
      className: `w-full text-left rounded-xl border-2 p-4 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${isSelected ? "border-primary bg-primary/5 shadow-luxury" : "border-border bg-card hover:border-primary/50 hover:shadow-elegant"}`,
      "aria-pressed": isSelected,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground font-display text-base leading-tight", children: service.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: `text-[11px] font-medium capitalize px-2 py-0.5 ${badgeClass}`,
                children: categoryKey
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground line-clamp-2 mb-3", children: service.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
              Number(service.durationMinutes),
              " min"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 font-semibold text-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "w-3.5 h-3.5" }),
              priceInDollars.toFixed(2)
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-smooth mt-0.5 ${isSelected ? "bg-primary border-primary" : "border-border"}`,
            children: isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3.5 h-3.5 text-primary-foreground" })
          }
        )
      ] })
    }
  );
}
function formatSlot(slot) {
  const [hourStr, minuteStr] = slot.split(":");
  const hour = Number.parseInt(hourStr, 10);
  const minute = minuteStr ?? "00";
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
  return `${displayHour}:${minute} ${period}`;
}
function TimeSlotGrid({
  slots,
  selected,
  onSelect,
  isLoading
}) {
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-3 sm:grid-cols-4 gap-2",
        "data-ocid": "booking.timeslot.loading_state",
        children: Array.from({ length: 8 }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 rounded-lg" }, `slot-skel-${i + 1}`))
      }
    );
  }
  if (slots.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center gap-2 py-6 text-center",
        "data-ocid": "booking.timeslot.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-8 h-8 text-muted-foreground/50" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No available slots for this date. Please try another day." })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "fieldset",
    {
      className: "grid grid-cols-3 sm:grid-cols-4 gap-2",
      "aria-label": "Available time slots",
      "data-ocid": "booking.timeslot_grid",
      children: slots.map((slot, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => onSelect(slot),
          "data-ocid": `booking.timeslot.${i + 1}`,
          className: `h-10 rounded-lg text-sm font-medium transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring border ${selected === slot ? "bg-primary text-primary-foreground border-primary shadow-luxury" : "bg-card border-border text-foreground hover:border-primary/60 hover:bg-primary/5"}`,
          "aria-pressed": selected === slot,
          children: formatSlot(slot)
        },
        slot
      ))
    }
  );
}
const EMPTY_DETAILS = {
  clientName: "",
  clientEmail: "",
  clientPhone: ""
};
function getNext30Days() {
  const days = [];
  const today = /* @__PURE__ */ new Date();
  for (let i = 0; i < 30; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d.toISOString().split("T")[0]);
  }
  return days;
}
function formatDisplayDate(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short"
  });
}
function SummaryRow({ label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between py-2 border-b border-border last:border-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: value })
  ] });
}
function Book() {
  const { actor, isFetching } = useActor(createActor);
  const [step, setStep] = reactExports.useState(1);
  const [selectedService, setSelectedService] = reactExports.useState(null);
  const [selectedBeautician, setSelectedBeautician] = reactExports.useState(null);
  const [selectedDate, setSelectedDate] = reactExports.useState("");
  const [selectedSlot, setSelectedSlot] = reactExports.useState(null);
  const [details, setDetails] = reactExports.useState(EMPTY_DETAILS);
  const [appointmentId, setAppointmentId] = reactExports.useState(null);
  const [checkoutUrl, setCheckoutUrl] = reactExports.useState(null);
  const days = getNext30Days();
  const servicesQuery = useQuery({
    queryKey: ["activeServices"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listActiveServices();
    },
    enabled: !!actor && !isFetching
  });
  const beauticiansQuery = useQuery({
    queryKey: ["activeBeauticians"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listActiveBeauticians();
    },
    enabled: !!actor && !isFetching
  });
  const slotsQuery = useQuery({
    queryKey: ["timeSlots", selectedBeautician == null ? void 0 : selectedBeautician.id, selectedDate],
    queryFn: async () => {
      if (!actor || !selectedBeautician || !selectedDate) return [];
      return actor.getAvailableTimeSlots(selectedBeautician.id, selectedDate);
    },
    enabled: !!actor && !isFetching && !!selectedBeautician && !!selectedDate
  });
  const bookMutation = useMutation({
    mutationFn: async () => {
      if (!actor || !selectedService || !selectedBeautician || !selectedSlot || !selectedDate)
        throw new Error("Missing booking data");
      const appt = await actor.bookAppointment({
        clientName: details.clientName,
        clientEmail: details.clientEmail,
        clientPhone: details.clientPhone,
        serviceId: selectedService.id,
        beauticianId: selectedBeautician.id,
        date: selectedDate,
        timeSlot: selectedSlot
      });
      return appt;
    },
    onSuccess: (appt) => {
      setAppointmentId(appt.id);
      try {
        localStorage.setItem("sgs_client_email", details.clientEmail);
      } catch {
      }
      setStep(4);
    },
    onError: () => {
      ue.error("Failed to book appointment. Please try again.");
    }
  });
  const payMutation = useMutation({
    mutationFn: async () => {
      if (!actor || !appointmentId) throw new Error("No appointment");
      const origin = window.location.origin;
      const url = await actor.createAppointmentPayment(
        appointmentId,
        `${origin}/book?success=1&appt=${String(appointmentId)}`,
        `${origin}/book?cancel=1`
      );
      return url;
    },
    onSuccess: (url) => {
      setCheckoutUrl(url);
      window.location.href = url;
    },
    onError: () => {
      ue.error("Payment setup failed. Please try again.");
    }
  });
  const handleServiceSelect = reactExports.useCallback((service) => {
    setSelectedService(service);
  }, []);
  const handleBeauticianSelect = reactExports.useCallback((beautician) => {
    setSelectedBeautician(beautician);
    setSelectedSlot(null);
  }, []);
  const handleDateSelect = reactExports.useCallback((date) => {
    setSelectedDate(date);
    setSelectedSlot(null);
  }, []);
  const handleDetailsChange = reactExports.useCallback(
    (field, value) => {
      setDetails((prev) => ({ ...prev, [field]: value }));
    },
    []
  );
  const canAdvanceStep1 = !!selectedService;
  const canAdvanceStep2 = !!selectedBeautician && !!selectedDate && !!selectedSlot;
  const canAdvanceStep3 = details.clientName.trim().length > 0 && details.clientEmail.trim().length > 0 && details.clientPhone.trim().length > 0;
  const isSuccess = typeof window !== "undefined" && new URLSearchParams(window.location.search).get("success") === "1";
  if (isSuccess) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "container py-20 flex flex-col items-center text-center max-w-lg mx-auto",
        "data-ocid": "booking.success_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-primary/15 flex items-center justify-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-10 h-10 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-semibold text-foreground mb-3", children: "Booking Confirmed!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "Payment received. Your appointment is confirmed. We'll see you soon at Sangeeta Glow Studio!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: () => {
                window.location.href = "/book";
              },
              "data-ocid": "booking.book_again_button",
              children: "Book Another Appointment"
            }
          )
        ]
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container text-center max-w-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Badge,
        {
          variant: "outline",
          className: "mb-3 text-primary border-primary/40",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3 h-3 mr-1" }),
            "Online Booking"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl sm:text-4xl font-semibold text-foreground mb-2", children: "Book Your Appointment" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Enhancing Beauty. Empowering You." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookingProgress, { currentStep: step }) }),
      step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "booking.step1.panel", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold mb-1", children: "Choose a Service" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-5", children: "Select the service you'd like to book." }),
        servicesQuery.isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-1 gap-3",
            "data-ocid": "booking.services.loading_state",
            children: Array.from({ length: 4 }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Skeleton,
              {
                className: "h-28 rounded-xl"
              },
              `svc-skel-${i + 1}`
            ))
          }
        ) : servicesQuery.data && servicesQuery.data.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "text-center py-12 text-muted-foreground",
            "data-ocid": "booking.services.empty_state",
            children: "No services available right now."
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: (servicesQuery.data ?? []).map((service, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          ServiceCard,
          {
            service,
            isSelected: (selectedService == null ? void 0 : selectedService.id) === service.id,
            onSelect: handleServiceSelect,
            index: i + 1
          },
          String(service.id)
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            disabled: !canAdvanceStep1,
            onClick: () => setStep(2),
            "data-ocid": "booking.step1.next_button",
            children: [
              "Continue",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-1" })
            ]
          }
        ) })
      ] }),
      step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "booking.step2.panel", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold mb-1", children: "Pick Your Beautician & Time" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-5", children: "Choose your preferred specialist, date, and time slot." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3", children: "Select Beautician" }),
        beauticiansQuery.isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-1 gap-3 mb-6",
            "data-ocid": "booking.beauticians.loading_state",
            children: Array.from({ length: 3 }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Skeleton,
              {
                className: "h-24 rounded-xl"
              },
              `beau-skel-${i + 1}`
            ))
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6", children: (beauticiansQuery.data ?? []).map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          BeauticianCard,
          {
            beautician: b,
            isSelected: (selectedBeautician == null ? void 0 : selectedBeautician.id) === b.id,
            onSelect: handleBeauticianSelect,
            index: i + 1
          },
          String(b.id)
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3", children: "Select Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex gap-2 overflow-x-auto pb-2 mb-6 snap-x",
            "data-ocid": "booking.date_scroll",
            children: days.map((d) => {
              const [, , dayNum] = d.split("-");
              const label = new Date(
                Number(d.split("-")[0]),
                Number(d.split("-")[1]) - 1,
                Number(dayNum)
              ).toLocaleDateString("en-IN", {
                weekday: "short",
                day: "numeric",
                month: "short"
              });
              const [weekday, ...rest] = label.split(", ");
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => handleDateSelect(d),
                  "data-ocid": `booking.date.${d}`,
                  className: `flex-shrink-0 snap-start flex flex-col items-center justify-center w-16 h-16 rounded-xl border-2 text-xs transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${selectedDate === d ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary/50"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] opacity-70", children: weekday }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: rest.join(", ") })
                  ]
                },
                d
              );
            })
          }
        ),
        selectedDate && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3", children: [
            "Available Times",
            selectedDate && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 normal-case font-normal text-foreground", children: [
              "— ",
              formatDisplayDate(selectedDate)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            TimeSlotGrid,
            {
              slots: slotsQuery.data ?? [],
              selected: selectedSlot,
              onSelect: setSelectedSlot,
              isLoading: slotsQuery.isLoading
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              onClick: () => setStep(1),
              "data-ocid": "booking.step2.back_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-1" }),
                "Back"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              disabled: !canAdvanceStep2,
              onClick: () => setStep(3),
              "data-ocid": "booking.step2.next_button",
              children: [
                "Continue",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-1" })
              ]
            }
          )
        ] })
      ] }),
      step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "booking.step3.panel", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold mb-1", children: "Your Details" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-5", children: "Tell us who's coming." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border shadow-elegant mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-5 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "clientName", className: "text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "inline w-3.5 h-3.5 mr-1" }),
              "Full Name ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "clientName",
                placeholder: "Priya Sharma",
                value: details.clientName,
                onChange: (e) => handleDetailsChange("clientName", e.target.value),
                "data-ocid": "booking.client_name_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "clientEmail", className: "text-sm", children: [
              "Email ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "clientEmail",
                type: "email",
                placeholder: "priya@example.com",
                value: details.clientEmail,
                onChange: (e) => handleDetailsChange("clientEmail", e.target.value),
                "data-ocid": "booking.client_email_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "clientPhone", className: "text-sm", children: [
              "Phone Number ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "clientPhone",
                type: "tel",
                placeholder: "+91 98765 43210",
                value: details.clientPhone,
                onChange: (e) => handleDetailsChange("clientPhone", e.target.value),
                "data-ocid": "booking.client_phone_input"
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-primary/20 bg-primary/5 shadow-luxury mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-foreground mb-3 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4 text-primary" }),
            "Booking Summary"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SummaryRow,
            {
              label: "Service",
              value: (selectedService == null ? void 0 : selectedService.name) ?? "—"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SummaryRow,
            {
              label: "Specialist",
              value: (selectedBeautician == null ? void 0 : selectedBeautician.name) ?? "—"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SummaryRow,
            {
              label: "Date",
              value: selectedDate ? formatDisplayDate(selectedDate) : "—"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryRow, { label: "Time", value: selectedSlot ?? "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SummaryRow,
            {
              label: "Duration",
              value: selectedService ? `${Number(selectedService.durationMinutes)} min` : "—"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-3 mt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-lg font-bold text-primary", children: [
              "₹",
              selectedService ? Number(selectedService.basePrice).toLocaleString(
                "en-IN"
              ) : "0"
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              onClick: () => setStep(2),
              "data-ocid": "booking.step3.back_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-1" }),
                "Back"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              disabled: !canAdvanceStep3 || bookMutation.isPending,
              onClick: () => bookMutation.mutate(),
              "data-ocid": "booking.step3.confirm_button",
              children: [
                bookMutation.isPending ? "Booking..." : "Confirm & Pay",
                !bookMutation.isPending && /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-1" })
              ]
            }
          )
        ] })
      ] }),
      step === 4 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center text-center py-6",
          "data-ocid": "booking.step4.panel",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-8 h-8 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-semibold mb-2", children: "Complete Payment" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-sm mb-2", children: "Your appointment has been reserved. Complete your payment to confirm your booking at Sangeeta Glow Studio." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 justify-center mb-8 mt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "text-primary border-primary/40",
                  children: selectedService == null ? void 0 : selectedService.name
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "border-border", children: selectedDate ? formatDisplayDate(selectedDate) : "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "border-border", children: selectedSlot ?? "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: "font-semibold border-primary/30 text-primary",
                  children: [
                    "₹",
                    selectedService ? Number(selectedService.basePrice).toLocaleString("en-IN") : "0"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "lg",
                disabled: payMutation.isPending || !!checkoutUrl,
                onClick: () => payMutation.mutate(),
                className: "w-full max-w-xs",
                "data-ocid": "booking.pay_button",
                children: payMutation.isPending ? "Redirecting to Stripe..." : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4 mr-2" }),
                  "Pay Now",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3.5 h-3.5 ml-2" })
                ] })
              }
            ),
            payMutation.isError && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "mt-3 text-sm text-destructive",
                "data-ocid": "booking.pay.error_state",
                children: "Payment setup failed. Please try again."
              }
            )
          ]
        }
      )
    ] }) })
  ] });
}
export {
  Book as default
};
