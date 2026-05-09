import { createActor } from "@/backend";
import type {
  Appointment as BackendAppointment,
  Beautician,
  Service,
} from "@/backend.d";
import { AppointmentStatus, PaymentStatus } from "@/backend.d";
import { Layout } from "@/components/layout/Layout";
import { EmptyState } from "@/components/ui/EmptyState";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuth } from "@/hooks/useAuth";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  Calendar,
  CalendarCheck,
  Clock,
  CreditCard,
  Loader2,
  RefreshCw,
  Sparkles,
  User,
  XCircle,
} from "lucide-react";
import { useCallback, useState } from "react";
import { toast } from "sonner";

// ─── Status config ──────────────────────────────────────────────────────────
const APPT_STATUS: Record<string, { label: string; classes: string }> = {
  [AppointmentStatus.pending]: {
    label: "Pending",
    classes: "bg-accent/20 text-accent-foreground border border-accent/30",
  },
  [AppointmentStatus.confirmed]: {
    label: "Confirmed",
    classes: "bg-primary/15 text-primary border border-primary/30",
  },
  [AppointmentStatus.completed]: {
    label: "Completed",
    classes: "bg-muted text-muted-foreground border border-border",
  },
  [AppointmentStatus.cancelled]: {
    label: "Cancelled",
    classes: "bg-destructive/10 text-destructive border border-destructive/20",
  },
};

const PAYMENT_STATUS: Record<string, { label: string; classes: string }> = {
  [PaymentStatus.unpaid]: {
    label: "Unpaid",
    classes:
      "bg-secondary/10 text-secondary-foreground border border-secondary/20",
  },
  [PaymentStatus.paid]: {
    label: "Paid",
    classes: "bg-primary/15 text-primary border border-primary/30",
  },
  [PaymentStatus.refunded]: {
    label: "Refunded",
    classes: "bg-muted text-muted-foreground border border-border",
  },
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
function isUpcoming(appt: BackendAppointment): boolean {
  const status = appt.status as string;
  if (
    status === AppointmentStatus.cancelled ||
    status === AppointmentStatus.completed
  )
    return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const apptDate = new Date(appt.date);
  apptDate.setHours(0, 0, 0, 0);
  return apptDate >= today;
}

function formatDate(dateStr: string): string {
  try {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

function getBeauticianName(id: bigint, beauticians: Beautician[]): string {
  const b = beauticians.find((b) => b.id === id);
  return b?.name ?? `Beautician #${id}`;
}

function getServiceName(id: bigint, services: Service[]): string {
  const s = services.find((s) => s.id === id);
  return s?.name ?? `Service #${id}`;
}

function getServicePrice(id: bigint, services: Service[]): bigint {
  const s = services.find((s) => s.id === id);
  return s?.basePrice ?? BigInt(0);
}

// ─── Reschedule Dialog ───────────────────────────────────────────────────────
interface RescheduleDialogProps {
  appointmentId: bigint;
  currentDate: string;
  beauticianId: bigint;
  onClose: () => void;
}

function RescheduleDialog({
  appointmentId,
  currentDate,
  beauticianId,
  onClose,
}: RescheduleDialogProps) {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  const [selectedDate, setSelectedDate] = useState(currentDate);
  const [selectedSlot, setSelectedSlot] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const { data: slots = [], isLoading: slotsLoading } = useQuery<string[]>({
    queryKey: ["slots", beauticianId.toString(), selectedDate],
    queryFn: async () => {
      if (!actor || !selectedDate) return [];
      return actor.getAvailableTimeSlots(beauticianId, selectedDate);
    },
    enabled: !!actor && !!selectedDate,
  });

  const reschedule = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      const ok = await actor.rescheduleAppointment(
        appointmentId,
        selectedDate,
        selectedSlot,
      );
      if (!ok) throw new Error("Reschedule failed");
    },
    onSuccess: () => {
      toast.success("Appointment rescheduled!");
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
      onClose();
    },
    onError: () => toast.error("Could not reschedule. Please try again."),
  });

  return (
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle className="font-display text-xl">
          Reschedule Appointment
        </DialogTitle>
        <DialogDescription className="font-body text-sm text-muted-foreground">
          Select a new date and available time slot.
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-4 py-2">
        <div>
          <label
            htmlFor="reschedule-date"
            className="block text-xs font-body font-medium text-foreground mb-1.5 uppercase tracking-wide"
          >
            New Date
          </label>
          <input
            id="reschedule-date"
            type="date"
            min={today}
            value={selectedDate}
            onChange={(e) => {
              setSelectedDate(e.target.value);
              setSelectedSlot("");
            }}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring"
            data-ocid="reschedule.date_input"
          />
        </div>

        {selectedDate && (
          <div>
            <p className="block text-xs font-body font-medium text-foreground mb-1.5 uppercase tracking-wide">
              Available Time Slots
            </p>
            {slotsLoading ? (
              <div className="flex items-center gap-2 text-muted-foreground text-sm font-body py-2">
                <Loader2 className="size-4 animate-spin" /> Fetching slots…
              </div>
            ) : slots.length === 0 ? (
              <p className="text-sm font-body text-muted-foreground py-2">
                No slots available on this date. Try another day.
              </p>
            ) : (
              <div className="grid grid-cols-3 gap-2">
                {slots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`rounded-lg px-2 py-2 text-xs font-body font-medium transition-smooth border ${
                      selectedSlot === slot
                        ? "bg-primary text-primary-foreground border-primary shadow-sm"
                        : "bg-background border-border hover:border-primary/50 hover:bg-primary/5 text-foreground"
                    }`}
                    data-ocid="reschedule.slot_button"
                  >
                    {slot}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <DialogFooter className="gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          className="font-body"
          data-ocid="reschedule.cancel_button"
        >
          Cancel
        </Button>
        <Button
          type="button"
          disabled={!selectedDate || !selectedSlot || reschedule.isPending}
          onClick={() => reschedule.mutate()}
          className="font-body"
          data-ocid="reschedule.confirm_button"
        >
          {reschedule.isPending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <RefreshCw className="size-4" />
          )}
          Confirm Reschedule
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}

// ─── Cancel Confirmation Dialog ──────────────────────────────────────────────
interface CancelDialogProps {
  appointmentId: bigint;
  serviceName: string;
  onClose: () => void;
}

function CancelDialog({
  appointmentId,
  serviceName,
  onClose,
}: CancelDialogProps) {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  const cancel = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      const ok = await actor.cancelAppointment(appointmentId);
      if (!ok) throw new Error("Cancellation failed");
    },
    onSuccess: () => {
      toast.success("Appointment cancelled.");
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
      onClose();
    },
    onError: () => toast.error("Could not cancel. Please try again."),
  });

  return (
    <DialogContent className="sm:max-w-sm">
      <DialogHeader>
        <div className="flex items-center gap-3 mb-1">
          <div className="flex size-10 items-center justify-center rounded-full bg-destructive/10">
            <AlertTriangle className="size-5 text-destructive" />
          </div>
          <DialogTitle className="font-display text-lg">
            Cancel Appointment
          </DialogTitle>
        </div>
        <DialogDescription className="font-body text-sm text-muted-foreground">
          Are you sure you want to cancel your{" "}
          <span className="font-medium text-foreground">{serviceName}</span>{" "}
          appointment? This action cannot be undone.
        </DialogDescription>
      </DialogHeader>
      <DialogFooter className="gap-2 mt-2">
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          className="font-body"
          data-ocid="cancel.dismiss_button"
        >
          Keep Appointment
        </Button>
        <Button
          type="button"
          variant="destructive"
          disabled={cancel.isPending}
          onClick={() => cancel.mutate()}
          className="font-body"
          data-ocid="cancel.confirm_button"
        >
          {cancel.isPending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <XCircle className="size-4" />
          )}
          Yes, Cancel
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}

// ─── Appointment Card ─────────────────────────────────────────────────────────
interface ApptCardProps {
  appt: BackendAppointment;
  index: number;
  beauticians: Beautician[];
  services: Service[];
  onReschedule: (appt: BackendAppointment) => void;
  onCancel: (appt: BackendAppointment) => void;
}

function AppointmentCard({
  appt,
  index,
  beauticians,
  services,
  onReschedule,
  onCancel,
}: ApptCardProps) {
  const statusKey = appt.status as string;
  const paymentKey = appt.paymentStatus as string;
  const statusCfg =
    APPT_STATUS[statusKey] ?? APPT_STATUS[AppointmentStatus.pending];
  const paymentCfg =
    PAYMENT_STATUS[paymentKey] ?? PAYMENT_STATUS[PaymentStatus.unpaid];
  const beauticianName = getBeauticianName(appt.beauticianId, beauticians);
  const serviceName = getServiceName(appt.serviceId, services);
  const price = getServicePrice(appt.serviceId, services);
  const canAct =
    statusKey === AppointmentStatus.pending ||
    statusKey === AppointmentStatus.confirmed;

  return (
    <Card
      className="border-border shadow-elegant overflow-hidden transition-smooth hover:shadow-luxury"
      data-ocid={`appointments.item.${index}`}
    >
      {/* Status stripe */}
      <div
        className={`h-1 w-full ${
          statusKey === AppointmentStatus.confirmed
            ? "bg-primary"
            : statusKey === AppointmentStatus.pending
              ? "bg-accent"
              : statusKey === AppointmentStatus.cancelled
                ? "bg-destructive"
                : "bg-muted"
        }`}
      />
      <CardContent className="p-5">
        {/* Top row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-display text-lg font-semibold text-foreground mb-0.5 truncate">
              {serviceName}
            </h3>
            <p className="text-sm text-muted-foreground font-body flex items-center gap-1.5">
              <User className="size-3.5 shrink-0" />
              <span className="truncate">with {beauticianName}</span>
            </p>
          </div>
          <div className="flex flex-col items-end gap-1.5 shrink-0">
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-body font-medium ${statusCfg.classes}`}
            >
              {statusCfg.label}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-body font-medium flex items-center gap-1 ${paymentCfg.classes}`}
            >
              <CreditCard className="size-3" />
              {paymentCfg.label}
            </span>
          </div>
        </div>

        {/* Date/time + price */}
        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground font-body">
          <span className="flex items-center gap-1.5">
            <Calendar className="size-3.5 text-primary" />
            {formatDate(appt.date)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5 text-primary" />
            {appt.timeSlot}
          </span>
          {price > BigInt(0) && (
            <span className="ml-auto font-display text-sm font-semibold text-primary">
              ₹{Number(price).toLocaleString("en-IN")}
            </span>
          )}
        </div>

        {/* Actions */}
        {canAct && (
          <div className="flex gap-2 mt-4 pt-4 border-t border-border">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => onCancel(appt)}
              className="font-body text-destructive border-destructive/30 hover:bg-destructive/5 hover:border-destructive/50"
              data-ocid={`appointments.cancel_button.${index}`}
            >
              <XCircle className="size-3.5" />
              Cancel
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => onReschedule(appt)}
              className="font-body text-primary border-primary/30 hover:bg-primary/5 hover:border-primary/50"
              data-ocid={`appointments.reschedule_button.${index}`}
            >
              <RefreshCw className="size-3.5" />
              Reschedule
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Appointments() {
  const { isAuthenticated, isLoading: authLoading, login } = useAuth();
  const { actor, isFetching } = useActor(createActor);

  const [rescheduleTarget, setRescheduleTarget] =
    useState<BackendAppointment | null>(null);
  const [cancelTarget, setCancelTarget] = useState<BackendAppointment | null>(
    null,
  );

  // Try to get email from localStorage (saved at booking time), allow manual override
  const storedEmail =
    typeof window !== "undefined"
      ? (localStorage.getItem("sgs_client_email") ?? "")
      : "";
  const [emailInput, setEmailInput] = useState(storedEmail);
  const [lookupEmail, setLookupEmail] = useState(storedEmail);

  const { data: appointments = [], isLoading: apptLoading } = useQuery<
    BackendAppointment[]
  >({
    queryKey: ["appointments", lookupEmail],
    queryFn: async () => {
      if (!actor || !lookupEmail) return [];
      return actor.getAppointmentsByEmail(lookupEmail);
    },
    enabled: !!actor && !isFetching && isAuthenticated && !!lookupEmail,
  });

  const { data: beauticians = [] } = useQuery<Beautician[]>({
    queryKey: ["beauticians"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listActiveBeauticians();
    },
    enabled: !!actor && !isFetching,
  });

  const { data: services = [] } = useQuery<Service[]>({
    queryKey: ["services"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listActiveServices();
    },
    enabled: !!actor && !isFetching,
  });

  const upcoming = appointments.filter(isUpcoming);
  const past = appointments.filter((a) => !isUpcoming(a));

  const handleReschedule = useCallback((appt: BackendAppointment) => {
    setRescheduleTarget(appt);
  }, []);

  const handleCancel = useCallback((appt: BackendAppointment) => {
    setCancelTarget(appt);
  }, []);

  // ── No email entered yet ──
  const needsEmailEntry = isAuthenticated && !lookupEmail && !apptLoading;

  // ── Loading auth ──
  if (authLoading) {
    return (
      <Layout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loader2 className="size-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  // ── Email lookup prompt (when no stored email) ──
  if (needsEmailEntry) {
    return (
      <Layout>
        <section className="bg-card border-b border-border py-10">
          <div className="container">
            <h1 className="font-display text-3xl font-semibold text-foreground">
              My Appointments
            </h1>
          </div>
        </section>
        <section className="bg-background py-16">
          <div
            className="container max-w-sm text-center"
            data-ocid="appointments.email_lookup.panel"
          >
            <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <CalendarCheck className="size-7 text-primary" />
            </div>
            <h2 className="font-display text-xl font-semibold text-foreground mb-2">
              Enter Your Booking Email
            </h2>
            <p className="text-sm text-muted-foreground font-body mb-6">
              Enter the email address you used when booking to view your
              appointments.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const trimmed = emailInput.trim();
                if (trimmed) {
                  localStorage.setItem("sgs_client_email", trimmed);
                  setLookupEmail(trimmed);
                }
              }}
              className="flex flex-col gap-3"
            >
              <input
                type="email"
                required
                placeholder="priya@example.com"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring"
                data-ocid="appointments.email_input"
              />
              <Button
                type="submit"
                className="w-full font-body"
                data-ocid="appointments.email_lookup_button"
              >
                View My Appointments
              </Button>
            </form>
          </div>
        </section>
      </Layout>
    );
  }

  // ── Not authenticated ──
  if (!isAuthenticated) {
    return (
      <Layout>
        <div
          className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center"
          data-ocid="appointments.auth_wall"
        >
          <div className="size-20 rounded-full bg-primary/10 flex items-center justify-center mb-5">
            <Sparkles className="size-9 text-primary" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-foreground mb-2">
            Sign In to View Appointments
          </h2>
          <p className="text-muted-foreground font-body text-sm max-w-xs mb-6">
            Please sign in with Internet Identity to view and manage your beauty
            appointments.
          </p>
          <Button
            onClick={login}
            size="lg"
            className="font-body"
            data-ocid="appointments.signin_button"
          >
            <Sparkles className="size-4" /> Sign In
          </Button>
        </div>
      </Layout>
    );
  }

  // ── Loading appointments ──
  if (apptLoading) {
    return (
      <Layout>
        <section className="bg-card border-b border-border py-10">
          <div className="container">
            <h1 className="font-display text-3xl font-semibold text-foreground">
              My Appointments
            </h1>
          </div>
        </section>
        <section className="bg-background py-10">
          <div className="container max-w-3xl space-y-4">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-32 rounded-xl bg-muted animate-pulse"
                data-ocid="appointments.loading_state"
              />
            ))}
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* ── Page header ── */}
      <section className="bg-card border-b border-border py-10">
        <div className="container flex flex-wrap items-center justify-between gap-4">
          <div>
            <Badge
              variant="outline"
              className="mb-2 text-primary border-primary/40 font-body text-xs"
            >
              My Bookings
            </Badge>
            <h1 className="font-display text-3xl font-semibold text-foreground">
              My Appointments
            </h1>
            <p className="text-muted-foreground font-body text-sm mt-1">
              {appointments.length > 0
                ? `${upcoming.length} upcoming · ${past.length} past`
                : "No appointments yet"}
            </p>
          </div>
          <Button
            asChild
            className="font-body"
            data-ocid="appointments.book_new_button"
          >
            <Link to="/book">
              <CalendarCheck className="size-4" /> Book New
            </Link>
          </Button>
        </div>
      </section>

      {/* ── Content ── */}
      <section className="bg-background py-10">
        <div className="container max-w-3xl space-y-10">
          {/* No appointments at all */}
          {appointments.length === 0 && (
            <EmptyState
              icon={Calendar}
              title="No appointments yet"
              description="Book your first beauty session with us — your glow awaits!"
              actionLabel="Book Now"
              onAction={() => {
                window.location.href = "/book";
              }}
              data-ocid="appointments.empty_state"
            />
          )}

          {/* Upcoming */}
          {upcoming.length > 0 && (
            <div data-ocid="appointments.upcoming_section">
              <div className="flex items-center gap-2 mb-4">
                <CalendarCheck className="size-4 text-primary" />
                <h2 className="font-display text-xl font-semibold text-foreground">
                  Upcoming
                </h2>
                <span className="ml-auto text-xs text-muted-foreground font-body">
                  {upcoming.length} appointment
                  {upcoming.length !== 1 ? "s" : ""}
                </span>
              </div>
              <div className="flex flex-col gap-4">
                {upcoming.map((appt, i) => (
                  <AppointmentCard
                    key={appt.id.toString()}
                    appt={appt}
                    index={i + 1}
                    beauticians={beauticians}
                    services={services}
                    onReschedule={handleReschedule}
                    onCancel={handleCancel}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Past */}
          {past.length > 0 && (
            <div data-ocid="appointments.past_section">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="size-4 text-muted-foreground" />
                <h2 className="font-display text-xl font-semibold text-foreground">
                  Past Appointments
                </h2>
                <span className="ml-auto text-xs text-muted-foreground font-body">
                  {past.length} appointment{past.length !== 1 ? "s" : ""}
                </span>
              </div>
              <div className="flex flex-col gap-4 opacity-80">
                {past.map((appt, i) => (
                  <AppointmentCard
                    key={appt.id.toString()}
                    appt={appt}
                    index={i + 1}
                    beauticians={beauticians}
                    services={services}
                    onReschedule={handleReschedule}
                    onCancel={handleCancel}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Upcoming empty but has past */}
          {appointments.length > 0 && upcoming.length === 0 && (
            <div
              className="rounded-xl border border-border bg-muted/30 p-6 text-center"
              data-ocid="appointments.no_upcoming_state"
            >
              <CalendarCheck className="size-8 text-muted-foreground mx-auto mb-3" />
              <p className="font-display text-base font-semibold text-foreground mb-1">
                No upcoming appointments
              </p>
              <p className="text-sm font-body text-muted-foreground mb-4">
                Ready for your next glow-up?
              </p>
              <Button
                asChild
                size="sm"
                className="font-body"
                data-ocid="appointments.book_cta_button"
              >
                <Link to="/book">Book a Session</Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* ── Reschedule Dialog ── */}
      <Dialog
        open={!!rescheduleTarget}
        onOpenChange={(open) => {
          if (!open) setRescheduleTarget(null);
        }}
      >
        {rescheduleTarget && (
          <RescheduleDialog
            appointmentId={rescheduleTarget.id}
            currentDate={rescheduleTarget.date}
            beauticianId={rescheduleTarget.beauticianId}
            onClose={() => setRescheduleTarget(null)}
          />
        )}
      </Dialog>

      {/* ── Cancel Dialog ── */}
      <Dialog
        open={!!cancelTarget}
        onOpenChange={(open) => {
          if (!open) setCancelTarget(null);
        }}
      >
        {cancelTarget && (
          <CancelDialog
            appointmentId={cancelTarget.id}
            serviceName={getServiceName(cancelTarget.serviceId, services)}
            onClose={() => setCancelTarget(null)}
          />
        )}
      </Dialog>
    </Layout>
  );
}
