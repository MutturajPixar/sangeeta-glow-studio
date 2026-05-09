import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface BookingRequest {
    clientName: string;
    date: string;
    clientEmail: string;
    beauticianId: bigint;
    clientPhone: string;
    serviceId: bigint;
    timeSlot: string;
}
export interface Service {
    id: bigint;
    name: string;
    depositPercent: bigint;
    description: string;
    isActive: boolean;
    durationMinutes: bigint;
    category: ServiceCategory;
    basePrice: bigint;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface Lead {
    id: ID;
    status: LeadStatus;
    name: string;
    createdAt: Timestamp;
    email: string;
    serviceInterest: string;
    message: string;
    phone: string;
}
export type ID = bigint;
export interface Beautician {
    id: bigint;
    bio: string;
    yearsExperience: bigint;
    name: string;
    isActive: boolean;
    specializations: Array<string>;
}
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export interface Appointment {
    id: ID;
    status: AppointmentStatus;
    paymentStatus: PaymentStatus;
    clientName: string;
    date: string;
    createdAt: Timestamp;
    clientEmail: string;
    beauticianId: bigint;
    clientPhone: string;
    serviceId: bigint;
    timeSlot: string;
    paymentIntentId?: string;
}
export enum AppointmentStatus {
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed",
    confirmed = "confirmed"
}
export enum LeadStatus {
    new_ = "new",
    contacted = "contacted"
}
export enum PaymentStatus {
    paid = "paid",
    refunded = "refunded",
    unpaid = "unpaid"
}
export enum ServiceCategory {
    hair = "hair",
    skin = "skin",
    nails = "nails",
    makeup = "makeup"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addBeautician(name: string, specializations: Array<string>, yearsExperience: bigint, bio: string): Promise<Beautician>;
    addService(name: string, description: string, category: ServiceCategory, durationMinutes: bigint, basePrice: bigint, depositPercent: bigint): Promise<Service>;
    adminCancelAppointment(id: ID): Promise<boolean>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    bookAppointment(req: BookingRequest): Promise<Appointment>;
    cancelAppointment(id: ID): Promise<boolean>;
    completeAppointment(id: ID): Promise<boolean>;
    confirmAppointment(id: ID): Promise<boolean>;
    confirmAppointmentPayment(appointmentId: ID, sessionId: string): Promise<boolean>;
    createAppointmentPayment(appointmentId: ID, successUrl: string, cancelUrl: string): Promise<string>;
    createCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    deactivateBeautician(id: bigint): Promise<boolean>;
    deactivateService(id: bigint): Promise<boolean>;
    deleteLead(id: ID): Promise<boolean>;
    getAllAppointments(): Promise<Array<Appointment>>;
    getAllBeauticians(): Promise<Array<Beautician>>;
    getAllServices(): Promise<Array<Service>>;
    getAppointmentsByEmail(email: string): Promise<Array<Appointment>>;
    getAvailableTimeSlots(beauticianId: bigint, date: string): Promise<Array<string>>;
    getCallerUserRole(): Promise<UserRole>;
    getLeads(): Promise<Array<Lead>>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    isCallerAdmin(): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    listActiveBeauticians(): Promise<Array<Beautician>>;
    listActiveServices(): Promise<Array<Service>>;
    markLeadContacted(id: ID): Promise<boolean>;
    rescheduleAppointment(id: ID, newDate: string, newTimeSlot: string): Promise<boolean>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    submitLead(name: string, email: string, phone: string, serviceInterest: string, message: string): Promise<Lead>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateBeautician(beautician: Beautician): Promise<boolean>;
    updateService(service: Service): Promise<boolean>;
}
