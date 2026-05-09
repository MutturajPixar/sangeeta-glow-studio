import { createActor } from "@/backend";
import type { Beautician, Service } from "@/backend";
import { BeauticianCard } from "@/components/booking/BeauticianCard";
import { BookingProgress } from "@/components/booking/BookingProgress";
import { ServiceCard } from "@/components/booking/ServiceCard";
import { TimeSlotGrid } from "@/components/booking/TimeSlotGrid";
import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle,
  CreditCard,
  ExternalLink,
  Sparkles,
  User,
} from "lucide-react";
import { useCallback, useState } from "react";
import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────
interface ClientDetails {
  clientName: string;
  clientEmail: string;
  clientPhone: string;
}

const EMPTY_DETAILS: ClientDetails = {
  clientName: "",
  clientEmail: "",
  clientPhone: "",
};

// ─── Date helpers ─────────────────────────────────────────────────────────────
function getNext30Days(): string[] {
  const days: string[] = [];
  const today = new Date();
  for (let i = 0; i < 30; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d.toISOString().split("T")[0]);
  }
  return days;
}

function formatDisplayDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

// ─── Summary Row ──────────────────────────────────────────────────────────────
function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-border last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-foreground">{value}</span>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Book() {
  const { actor, isFetching } = useActor(createActor);

  // Step state
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedBeautician, setSelectedBeautician] =
    useState<Beautician | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [details, setDetails] = useState<ClientDetails>(EMPTY_DETAILS);
  const [appointmentId, setAppointmentId] = useState<bigint | null>(null);
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null);

  const days = getNext30Days();

  // ── Queries ──────────────────────────────────────────────────────────────────
  const servicesQuery = useQuery({
    queryKey: ["activeServices"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listActiveServices();
    },
    enabled: !!actor && !isFetching,
  });

  const beauticiansQuery = useQuery({
    queryKey: ["activeBeauticians"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listActiveBeauticians();
    },
    enabled: !!actor && !isFetching,
  });

  const slotsQuery = useQuery({
    queryKey: ["timeSlots", selectedBeautician?.id, selectedDate],
    queryFn: async () => {
      if (!actor || !selectedBeautician || !selectedDate) return [];
      return actor.getAvailableTimeSlots(selectedBeautician.id, selectedDate);
    },
    enabled: !!actor && !isFetching && !!selectedBeautician && !!selectedDate,
  });

  // ── Mutations ────────────────────────────────────────────────────────────────
  const bookMutation = useMutation({
    mutationFn: async () => {
      if (
        !actor ||
        !selectedService ||
        !selectedBeautician ||
        !selectedSlot ||
        !selectedDate
      )
        throw new Error("Missing booking data");
      const appt = await actor.bookAppointment({
        clientName: details.clientName,
        clientEmail: details.clientEmail,
        clientPhone: details.clientPhone,
        serviceId: selectedService.id,
        beauticianId: selectedBeautician.id,
        date: selectedDate,
        timeSlot: selectedSlot,
      });
      return appt;
    },
    onSuccess: (appt) => {
      setAppointmentId(appt.id);
      // Store email in localStorage so Appointments page can look up by email
      try {
        localStorage.setItem("sgs_client_email", details.clientEmail);
      } catch {
        // ignore storage errors
      }
      setStep(4);
    },
    onError: () => {
      toast.error("Failed to book appointment. Please try again.");
    },
  });

  const payMutation = useMutation({
    mutationFn: async () => {
      if (!actor || !appointmentId) throw new Error("No appointment");
      const origin = window.location.origin;
      const url = await actor.createAppointmentPayment(
        appointmentId,
        `${origin}/book?success=1&appt=${String(appointmentId)}`,
        `${origin}/book?cancel=1`,
      );
      return url;
    },
    onSuccess: (url) => {
      setCheckoutUrl(url);
      window.location.href = url;
    },
    onError: () => {
      toast.error("Payment setup failed. Please try again.");
    },
  });

  // ── Handlers ─────────────────────────────────────────────────────────────────
  const handleServiceSelect = useCallback((service: Service) => {
    setSelectedService(service);
  }, []);

  const handleBeauticianSelect = useCallback((beautician: Beautician) => {
    setSelectedBeautician(beautician);
    setSelectedSlot(null);
  }, []);

  const handleDateSelect = useCallback((date: string) => {
    setSelectedDate(date);
    setSelectedSlot(null);
  }, []);

  const handleDetailsChange = useCallback(
    (field: keyof ClientDetails, value: string) => {
      setDetails((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const canAdvanceStep1 = !!selectedService;
  const canAdvanceStep2 =
    !!selectedBeautician && !!selectedDate && !!selectedSlot;
  const canAdvanceStep3 =
    details.clientName.trim().length > 0 &&
    details.clientEmail.trim().length > 0 &&
    details.clientPhone.trim().length > 0;

  // ── Success state (after Stripe redirect) ────────────────────────────────────
  const isSuccess =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("success") === "1";

  if (isSuccess) {
    return (
      <Layout>
        <div
          className="container py-20 flex flex-col items-center text-center max-w-lg mx-auto"
          data-ocid="booking.success_state"
        >
          <div className="w-20 h-20 rounded-full bg-primary/15 flex items-center justify-center mb-6">
            <CheckCircle className="w-10 h-10 text-primary" />
          </div>
          <h2 className="font-display text-3xl font-semibold text-foreground mb-3">
            Booking Confirmed!
          </h2>
          <p className="text-muted-foreground mb-8">
            Payment received. Your appointment is confirmed. We'll see you soon
            at Sangeeta Glow Studio!
          </p>
          <Button
            onClick={() => {
              window.location.href = "/book";
            }}
            data-ocid="booking.book_again_button"
          >
            Book Another Appointment
          </Button>
        </div>
      </Layout>
    );
  }

  // ── Render ────────────────────────────────────────────────────────────────────
  return (
    <Layout>
      {/* Page header */}
      <section className="bg-card border-b border-border py-10">
        <div className="container text-center max-w-2xl">
          <Badge
            variant="outline"
            className="mb-3 text-primary border-primary/40"
          >
            <Sparkles className="w-3 h-3 mr-1" />
            Online Booking
          </Badge>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground mb-2">
            Book Your Appointment
          </h1>
          <p className="text-muted-foreground text-sm">
            Enhancing Beauty. Empowering You.
          </p>
        </div>
      </section>

      <section className="bg-background py-8">
        <div className="container max-w-2xl">
          {/* Progress */}
          <div className="mb-8">
            <BookingProgress currentStep={step} />
          </div>

          {/* ── Step 1: Select Service ── */}
          {step === 1 && (
            <div data-ocid="booking.step1.panel">
              <h2 className="font-display text-xl font-semibold mb-1">
                Choose a Service
              </h2>
              <p className="text-sm text-muted-foreground mb-5">
                Select the service you'd like to book.
              </p>

              {servicesQuery.isLoading ? (
                <div
                  className="grid grid-cols-1 gap-3"
                  data-ocid="booking.services.loading_state"
                >
                  {Array.from({ length: 4 }, (_, i) => (
                    <Skeleton
                      key={`svc-skel-${i + 1}`}
                      className="h-28 rounded-xl"
                    />
                  ))}
                </div>
              ) : servicesQuery.data && servicesQuery.data.length === 0 ? (
                <div
                  className="text-center py-12 text-muted-foreground"
                  data-ocid="booking.services.empty_state"
                >
                  No services available right now.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(servicesQuery.data ?? []).map((service, i) => (
                    <ServiceCard
                      key={String(service.id)}
                      service={service}
                      isSelected={selectedService?.id === service.id}
                      onSelect={handleServiceSelect}
                      index={i + 1}
                    />
                  ))}
                </div>
              )}

              <div className="mt-6 flex justify-end">
                <Button
                  disabled={!canAdvanceStep1}
                  onClick={() => setStep(2)}
                  data-ocid="booking.step1.next_button"
                >
                  Continue
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* ── Step 2: Beautician, Date & Time ── */}
          {step === 2 && (
            <div data-ocid="booking.step2.panel">
              <h2 className="font-display text-xl font-semibold mb-1">
                Pick Your Beautician & Time
              </h2>
              <p className="text-sm text-muted-foreground mb-5">
                Choose your preferred specialist, date, and time slot.
              </p>

              {/* Beauticians */}
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">
                Select Beautician
              </h3>
              {beauticiansQuery.isLoading ? (
                <div
                  className="grid grid-cols-1 gap-3 mb-6"
                  data-ocid="booking.beauticians.loading_state"
                >
                  {Array.from({ length: 3 }, (_, i) => (
                    <Skeleton
                      key={`beau-skel-${i + 1}`}
                      className="h-24 rounded-xl"
                    />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {(beauticiansQuery.data ?? []).map((b, i) => (
                    <BeauticianCard
                      key={String(b.id)}
                      beautician={b}
                      isSelected={selectedBeautician?.id === b.id}
                      onSelect={handleBeauticianSelect}
                      index={i + 1}
                    />
                  ))}
                </div>
              )}

              {/* Date picker */}
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">
                Select Date
              </h3>
              <div
                className="flex gap-2 overflow-x-auto pb-2 mb-6 snap-x"
                data-ocid="booking.date_scroll"
              >
                {days.map((d) => {
                  const [, , dayNum] = d.split("-");
                  const label = new Date(
                    Number(d.split("-")[0]),
                    Number(d.split("-")[1]) - 1,
                    Number(dayNum),
                  ).toLocaleDateString("en-IN", {
                    weekday: "short",
                    day: "numeric",
                    month: "short",
                  });
                  const [weekday, ...rest] = label.split(", ");
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => handleDateSelect(d)}
                      data-ocid={`booking.date.${d}`}
                      className={`flex-shrink-0 snap-start flex flex-col items-center justify-center w-16 h-16 rounded-xl border-2 text-xs transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        selectedDate === d
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card hover:border-primary/50"
                      }`}
                    >
                      <span className="text-[10px] opacity-70">{weekday}</span>
                      <span className="font-semibold">{rest.join(", ")}</span>
                    </button>
                  );
                })}
              </div>

              {/* Time slots */}
              {selectedDate && (
                <>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">
                    Available Times
                    {selectedDate && (
                      <span className="ml-2 normal-case font-normal text-foreground">
                        — {formatDisplayDate(selectedDate)}
                      </span>
                    )}
                  </h3>
                  <TimeSlotGrid
                    slots={slotsQuery.data ?? []}
                    selected={selectedSlot}
                    onSelect={setSelectedSlot}
                    isLoading={slotsQuery.isLoading}
                  />
                </>
              )}

              <div className="mt-6 flex justify-between">
                <Button
                  variant="outline"
                  onClick={() => setStep(1)}
                  data-ocid="booking.step2.back_button"
                >
                  <ArrowLeft className="w-4 h-4 mr-1" />
                  Back
                </Button>
                <Button
                  disabled={!canAdvanceStep2}
                  onClick={() => setStep(3)}
                  data-ocid="booking.step2.next_button"
                >
                  Continue
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* ── Step 3: Client Details + Summary ── */}
          {step === 3 && (
            <div data-ocid="booking.step3.panel">
              <h2 className="font-display text-xl font-semibold mb-1">
                Your Details
              </h2>
              <p className="text-sm text-muted-foreground mb-5">
                Tell us who's coming.
              </p>

              <Card className="border-border shadow-elegant mb-5">
                <CardContent className="pt-5 space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="clientName" className="text-sm">
                      <User className="inline w-3.5 h-3.5 mr-1" />
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="clientName"
                      placeholder="Priya Sharma"
                      value={details.clientName}
                      onChange={(e) =>
                        handleDetailsChange("clientName", e.target.value)
                      }
                      data-ocid="booking.client_name_input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="clientEmail" className="text-sm">
                      Email <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="clientEmail"
                      type="email"
                      placeholder="priya@example.com"
                      value={details.clientEmail}
                      onChange={(e) =>
                        handleDetailsChange("clientEmail", e.target.value)
                      }
                      data-ocid="booking.client_email_input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="clientPhone" className="text-sm">
                      Phone Number <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="clientPhone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={details.clientPhone}
                      onChange={(e) =>
                        handleDetailsChange("clientPhone", e.target.value)
                      }
                      data-ocid="booking.client_phone_input"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Booking summary */}
              <Card className="border-primary/20 bg-primary/5 shadow-luxury mb-5">
                <CardContent className="pt-5">
                  <h3 className="font-display font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    Booking Summary
                  </h3>
                  <SummaryRow
                    label="Service"
                    value={selectedService?.name ?? "—"}
                  />
                  <SummaryRow
                    label="Specialist"
                    value={selectedBeautician?.name ?? "—"}
                  />
                  <SummaryRow
                    label="Date"
                    value={selectedDate ? formatDisplayDate(selectedDate) : "—"}
                  />
                  <SummaryRow label="Time" value={selectedSlot ?? "—"} />
                  <SummaryRow
                    label="Duration"
                    value={
                      selectedService
                        ? `${Number(selectedService.durationMinutes)} min`
                        : "—"
                    }
                  />
                  <div className="flex items-center justify-between pt-3 mt-1">
                    <span className="font-semibold text-foreground">Total</span>
                    <span className="font-display text-lg font-bold text-primary">
                      ₹
                      {selectedService
                        ? Number(selectedService.basePrice).toLocaleString(
                            "en-IN",
                          )
                        : "0"}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-between">
                <Button
                  variant="outline"
                  onClick={() => setStep(2)}
                  data-ocid="booking.step3.back_button"
                >
                  <ArrowLeft className="w-4 h-4 mr-1" />
                  Back
                </Button>
                <Button
                  disabled={!canAdvanceStep3 || bookMutation.isPending}
                  onClick={() => bookMutation.mutate()}
                  data-ocid="booking.step3.confirm_button"
                >
                  {bookMutation.isPending ? "Booking..." : "Confirm & Pay"}
                  {!bookMutation.isPending && (
                    <ArrowRight className="w-4 h-4 ml-1" />
                  )}
                </Button>
              </div>
            </div>
          )}

          {/* ── Step 4: Payment ── */}
          {step === 4 && (
            <div
              className="flex flex-col items-center text-center py-6"
              data-ocid="booking.step4.panel"
            >
              <div className="w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center mb-5">
                <CreditCard className="w-8 h-8 text-primary" />
              </div>
              <h2 className="font-display text-2xl font-semibold mb-2">
                Complete Payment
              </h2>
              <p className="text-sm text-muted-foreground max-w-sm mb-2">
                Your appointment has been reserved. Complete your payment to
                confirm your booking at Sangeeta Glow Studio.
              </p>

              {/* Summary pill */}
              <div className="flex flex-wrap gap-2 justify-center mb-8 mt-2">
                <Badge
                  variant="outline"
                  className="text-primary border-primary/40"
                >
                  {selectedService?.name}
                </Badge>
                <Badge variant="outline" className="border-border">
                  {selectedDate ? formatDisplayDate(selectedDate) : "—"}
                </Badge>
                <Badge variant="outline" className="border-border">
                  {selectedSlot ?? "—"}
                </Badge>
                <Badge
                  variant="outline"
                  className="font-semibold border-primary/30 text-primary"
                >
                  ₹
                  {selectedService
                    ? Number(selectedService.basePrice).toLocaleString("en-IN")
                    : "0"}
                </Badge>
              </div>

              <Button
                size="lg"
                disabled={payMutation.isPending || !!checkoutUrl}
                onClick={() => payMutation.mutate()}
                className="w-full max-w-xs"
                data-ocid="booking.pay_button"
              >
                {payMutation.isPending ? (
                  "Redirecting to Stripe..."
                ) : (
                  <>
                    <CreditCard className="w-4 h-4 mr-2" />
                    Pay Now
                    <ExternalLink className="w-3.5 h-3.5 ml-2" />
                  </>
                )}
              </Button>

              {payMutation.isError && (
                <p
                  className="mt-3 text-sm text-destructive"
                  data-ocid="booking.pay.error_state"
                >
                  Payment setup failed. Please try again.
                </p>
              )}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
