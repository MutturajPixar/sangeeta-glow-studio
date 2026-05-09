import type { Appointment } from "@/backend.d.ts";
import { EmptyState } from "@/components/ui/EmptyState";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { CalendarDays, CheckCircle, Mail, Phone, XCircle } from "lucide-react";
import { toast } from "sonner";

interface AppointmentsTableProps {
  appointments: Appointment[];
  isLoading: boolean;
  onConfirm: (id: bigint) => Promise<void>;
  onComplete: (id: bigint) => Promise<void>;
  onCancel: (id: bigint) => Promise<void>;
  beauticiansMap: Map<string, string>;
  servicesMap: Map<string, string>;
}

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-amber-500/15 text-amber-700 border-amber-300",
  confirmed: "bg-primary/15 text-primary border-primary/30",
  completed: "bg-muted text-muted-foreground border-border",
  cancelled: "bg-destructive/10 text-destructive border-destructive/20",
};

const PAYMENT_STYLES: Record<string, string> = {
  paid: "bg-green-500/15 text-green-700 border-green-300",
  unpaid: "bg-amber-500/15 text-amber-700 border-amber-300",
  refunded: "bg-muted text-muted-foreground border-border",
};

export function AppointmentsTable({
  appointments,
  isLoading,
  onConfirm,
  onComplete,
  onCancel,
  beauticiansMap,
  servicesMap,
}: AppointmentsTableProps) {
  if (isLoading) {
    return (
      <div
        className="flex flex-col gap-3"
        data-ocid="appointments.loading_state"
      >
        {Array.from({ length: 3 }, (_, i) => (
          <Card key={`apt-skel-${i + 1}`} className="border-border">
            <CardContent className="p-4">
              <Skeleton className="h-4 w-40 mb-2" />
              <Skeleton className="h-3 w-56" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (appointments.length === 0) {
    return (
      <EmptyState
        icon={CalendarDays}
        title="No appointments yet"
        description="Booked appointments will appear here once clients schedule a session."
        data-ocid="appointments.empty_state"
      />
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {appointments.map((apt, i) => {
        const statusKey = String(apt.status);
        const paymentKey = String(apt.paymentStatus);
        const beauticianName =
          beauticiansMap.get(String(apt.beauticianId)) ??
          `#${apt.beauticianId}`;
        const serviceName =
          servicesMap.get(String(apt.serviceId)) ?? `#${apt.serviceId}`;

        return (
          <Card
            key={String(apt.id)}
            className="border-border shadow-elegant hover:shadow-luxury transition-smooth"
            data-ocid={`appointments.item.${i + 1}`}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h3 className="font-display font-semibold text-foreground">
                      {apt.clientName}
                    </h3>
                    <Badge
                      variant="outline"
                      className={`text-xs font-body capitalize ${STATUS_STYLES[statusKey] ?? ""}`}
                    >
                      {statusKey}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={`text-xs font-body capitalize ${PAYMENT_STYLES[paymentKey] ?? ""}`}
                    >
                      {paymentKey}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground font-body mb-1.5">
                    {serviceName} &middot; {beauticianName}
                  </p>
                  <div className="flex flex-wrap gap-3 text-xs text-muted-foreground font-body">
                    <span className="flex items-center gap-1">
                      <CalendarDays className="size-3" />
                      {apt.date} &middot; {apt.timeSlot}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="size-3" />
                      {apt.clientPhone}
                    </span>
                    {apt.clientEmail && (
                      <span className="flex items-center gap-1">
                        <Mail className="size-3" />
                        {apt.clientEmail}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex flex-col gap-1.5 shrink-0">
                  {statusKey === "pending" && (
                    <Button
                      size="sm"
                      className="font-body h-7 text-xs"
                      data-ocid={`appointments.confirm_button.${i + 1}`}
                      onClick={async () => {
                        try {
                          await onConfirm(apt.id);
                          toast.success(
                            `${apt.clientName}'s appointment confirmed!`,
                          );
                        } catch {
                          toast.error("Failed to confirm appointment");
                        }
                      }}
                    >
                      <CheckCircle className="size-3" /> Confirm
                    </Button>
                  )}
                  {statusKey === "confirmed" && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="font-body h-7 text-xs border-primary/30 text-primary hover:bg-primary/10"
                      data-ocid={`appointments.complete_button.${i + 1}`}
                      onClick={async () => {
                        try {
                          await onComplete(apt.id);
                          toast.success("Appointment marked as complete");
                        } catch {
                          toast.error("Failed to complete appointment");
                        }
                      }}
                    >
                      Complete
                    </Button>
                  )}
                  {(statusKey === "pending" || statusKey === "confirmed") && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="font-body h-7 text-xs text-destructive hover:text-destructive hover:bg-destructive/10"
                      data-ocid={`appointments.cancel_button.${i + 1}`}
                      onClick={async () => {
                        try {
                          await onCancel(apt.id);
                          toast.success("Appointment cancelled");
                        } catch {
                          toast.error("Failed to cancel appointment");
                        }
                      }}
                    >
                      <XCircle className="size-3" /> Cancel
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
