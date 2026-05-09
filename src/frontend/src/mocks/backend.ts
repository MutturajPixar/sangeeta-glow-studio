import type { backendInterface } from "../backend";
import {
  AppointmentStatus,
  LeadStatus,
  PaymentStatus,
  ServiceCategory,
  UserRole,
} from "../backend";

export const mockBackend: backendInterface = {
  _initializeAccessControl: async () => undefined,

  addBeautician: async (name, specializations, yearsExperience, bio) => ({
    id: BigInt(1),
    name,
    specializations,
    yearsExperience,
    bio,
    isActive: true,
  }),

  addService: async (name, description, category, durationMinutes, basePrice, depositPercent) => ({
    id: BigInt(1),
    name,
    description,
    category,
    durationMinutes,
    basePrice,
    depositPercent,
    isActive: true,
  }),

  adminCancelAppointment: async () => true,

  assignCallerUserRole: async () => undefined,

  bookAppointment: async (req) => ({
    id: BigInt(1),
    clientName: req.clientName,
    clientEmail: req.clientEmail,
    clientPhone: req.clientPhone,
    beauticianId: req.beauticianId,
    serviceId: req.serviceId,
    date: req.date,
    timeSlot: req.timeSlot,
    status: AppointmentStatus.pending,
    paymentStatus: PaymentStatus.unpaid,
    createdAt: BigInt(Date.now()),
  }),

  cancelAppointment: async () => true,

  completeAppointment: async () => true,

  confirmAppointment: async () => true,

  confirmAppointmentPayment: async () => true,

  createAppointmentPayment: async () => "https://checkout.stripe.com/mock-session",

  createCheckoutSession: async () => "https://checkout.stripe.com/mock-session",

  deactivateBeautician: async () => true,

  deactivateService: async () => true,

  deleteLead: async () => true,

  getAllAppointments: async () => [
    {
      id: BigInt(1),
      clientName: "Meera Patel",
      clientEmail: "meera@example.com",
      clientPhone: "+91 98765 43210",
      beauticianId: BigInt(1),
      serviceId: BigInt(1),
      date: "2026-05-15",
      timeSlot: "10:00 AM",
      status: AppointmentStatus.confirmed,
      paymentStatus: PaymentStatus.paid,
      createdAt: BigInt(Date.now() - 86400000),
    },
    {
      id: BigInt(2),
      clientName: "Riya Sharma",
      clientEmail: "riya@example.com",
      clientPhone: "+91 91234 56789",
      beauticianId: BigInt(2),
      serviceId: BigInt(2),
      date: "2026-05-16",
      timeSlot: "2:00 PM",
      status: AppointmentStatus.pending,
      paymentStatus: PaymentStatus.unpaid,
      createdAt: BigInt(Date.now() - 3600000),
    },
  ],

  getAllBeauticians: async () => [
    {
      id: BigInt(1),
      name: "Priya Sharma",
      specializations: ["Bridal Makeup", "Hair Styling", "Skin Care"],
      yearsExperience: BigInt(12),
      bio: "Priya is a highly skilled bridal specialist with over a decade of experience transforming brides on their most special day. Her expertise in traditional and contemporary makeup techniques makes her the go-to artist for weddings and special events.",
      isActive: true,
    },
    {
      id: BigInt(2),
      name: "Anjali Mehta",
      specializations: ["Facials", "Waxing", "Eyebrow Threading", "Nail Art"],
      yearsExperience: BigInt(8),
      bio: "Anjali brings precision and artistry to every treatment. Known for her flawless nail art and relaxing facial treatments, she has built a loyal clientele who trust her for their regular beauty maintenance.",
      isActive: true,
    },
    {
      id: BigInt(3),
      name: "Deepika Nair",
      specializations: ["Hair Color", "Keratin Treatment", "Balayage", "Hair Extensions"],
      yearsExperience: BigInt(10),
      bio: "Deepika is a certified hair color expert trained in the latest international techniques. Her creative approach to balayage and color corrections has earned her recognition as one of the top hair specialists in the studio.",
      isActive: true,
    },
  ],

  getAllServices: async () => [
    {
      id: BigInt(1),
      name: "Bridal Full Makeup",
      description: "Complete bridal transformation including foundation, contouring, eye makeup, and long-lasting setting. Includes trial session and touch-up kit.",
      category: ServiceCategory.makeup,
      durationMinutes: BigInt(120),
      basePrice: BigInt(150000),
      depositPercent: BigInt(30),
      isActive: true,
    },
    {
      id: BigInt(2),
      name: "Luxury Facial",
      description: "Deep cleansing facial using premium skincare products. Includes exfoliation, steam, extractions, mask, and hydrating serum for a radiant glow.",
      category: ServiceCategory.skin,
      durationMinutes: BigInt(60),
      basePrice: BigInt(8000),
      depositPercent: BigInt(20),
      isActive: true,
    },
    {
      id: BigInt(3),
      name: "Balayage Hair Color",
      description: "Freehand hair painting technique that creates a natural sun-kissed look. Custom blending of colors tailored to your skin tone and style.",
      category: ServiceCategory.hair,
      durationMinutes: BigInt(150),
      basePrice: BigInt(20000),
      depositPercent: BigInt(25),
      isActive: true,
    },
    {
      id: BigInt(4),
      name: "Gel Nail Extension",
      description: "Professional gel nail extensions with custom shape, length, and nail art design. Long-lasting, chip-resistant finish with a high-gloss top coat.",
      category: ServiceCategory.nails,
      durationMinutes: BigInt(90),
      basePrice: BigInt(6500),
      depositPercent: BigInt(20),
      isActive: true,
    },
  ],

  getAppointmentsByEmail: async () => [
    {
      id: BigInt(1),
      clientName: "Meera Patel",
      clientEmail: "meera@example.com",
      clientPhone: "+91 98765 43210",
      beauticianId: BigInt(1),
      serviceId: BigInt(1),
      date: "2026-05-15",
      timeSlot: "10:00 AM",
      status: AppointmentStatus.confirmed,
      paymentStatus: PaymentStatus.paid,
      createdAt: BigInt(Date.now() - 86400000),
    },
  ],

  getAvailableTimeSlots: async () => [
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
  ],

  getCallerUserRole: async () => UserRole.admin,

  getLeads: async () => [
    {
      id: BigInt(1),
      name: "Kavya Reddy",
      email: "kavya@example.com",
      phone: "+91 99887 76655",
      serviceInterest: "Bridal Makeup",
      message: "Looking for bridal makeup for my wedding in June. Please contact me.",
      status: LeadStatus.new_,
      createdAt: BigInt(Date.now() - 7200000),
    },
    {
      id: BigInt(2),
      name: "Sunita Gupta",
      email: "sunita@example.com",
      phone: "+91 88776 65544",
      serviceInterest: "Luxury Facial",
      message: "Interested in a monthly facial package. Would love to know about deals.",
      status: LeadStatus.contacted,
      createdAt: BigInt(Date.now() - 172800000),
    },
  ],

  getStripeSessionStatus: async () => ({
    __kind__: "completed",
    completed: { response: "paid" },
  }),

  isCallerAdmin: async () => true,

  isStripeConfigured: async () => false,

  listActiveBeauticians: async () => [
    {
      id: BigInt(1),
      name: "Priya Sharma",
      specializations: ["Bridal Makeup", "Hair Styling", "Skin Care"],
      yearsExperience: BigInt(12),
      bio: "Priya is a highly skilled bridal specialist with over a decade of experience transforming brides on their most special day.",
      isActive: true,
    },
    {
      id: BigInt(2),
      name: "Anjali Mehta",
      specializations: ["Facials", "Waxing", "Eyebrow Threading", "Nail Art"],
      yearsExperience: BigInt(8),
      bio: "Anjali brings precision and artistry to every treatment.",
      isActive: true,
    },
    {
      id: BigInt(3),
      name: "Deepika Nair",
      specializations: ["Hair Color", "Keratin Treatment", "Balayage", "Hair Extensions"],
      yearsExperience: BigInt(10),
      bio: "Deepika is a certified hair color expert trained in the latest international techniques.",
      isActive: true,
    },
  ],

  listActiveServices: async () => [
    {
      id: BigInt(1),
      name: "Bridal Full Makeup",
      description: "Complete bridal transformation including foundation, contouring, eye makeup, and long-lasting setting.",
      category: ServiceCategory.makeup,
      durationMinutes: BigInt(120),
      basePrice: BigInt(150000),
      depositPercent: BigInt(30),
      isActive: true,
    },
    {
      id: BigInt(2),
      name: "Luxury Facial",
      description: "Deep cleansing facial using premium skincare products.",
      category: ServiceCategory.skin,
      durationMinutes: BigInt(60),
      basePrice: BigInt(8000),
      depositPercent: BigInt(20),
      isActive: true,
    },
    {
      id: BigInt(3),
      name: "Balayage Hair Color",
      description: "Freehand hair painting technique that creates a natural sun-kissed look.",
      category: ServiceCategory.hair,
      durationMinutes: BigInt(150),
      basePrice: BigInt(20000),
      depositPercent: BigInt(25),
      isActive: true,
    },
    {
      id: BigInt(4),
      name: "Gel Nail Extension",
      description: "Professional gel nail extensions with custom shape, length, and nail art design.",
      category: ServiceCategory.nails,
      durationMinutes: BigInt(90),
      basePrice: BigInt(6500),
      depositPercent: BigInt(20),
      isActive: true,
    },
  ],

  markLeadContacted: async () => true,

  rescheduleAppointment: async () => true,

  setStripeConfiguration: async () => undefined,

  submitLead: async (name, email, phone, serviceInterest, message) => ({
    id: BigInt(99),
    name,
    email,
    phone,
    serviceInterest,
    message,
    status: LeadStatus.new_,
    createdAt: BigInt(Date.now()),
  }),

  transform: async (input) => ({
    status: input.response.status,
    body: input.response.body,
    headers: input.response.headers,
  }),

  updateBeautician: async () => true,

  updateService: async () => true,
};
