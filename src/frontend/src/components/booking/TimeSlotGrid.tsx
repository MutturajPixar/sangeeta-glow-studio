import { Skeleton } from "@/components/ui/skeleton";
import { Clock } from "lucide-react";

interface TimeSlotGridProps {
  slots: string[];
  selected: string | null;
  onSelect: (slot: string) => void;
  isLoading: boolean;
}

function formatSlot(slot: string): string {
  const [hourStr, minuteStr] = slot.split(":");
  const hour = Number.parseInt(hourStr, 10);
  const minute = minuteStr ?? "00";
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
  return `${displayHour}:${minute} ${period}`;
}

export function TimeSlotGrid({
  slots,
  selected,
  onSelect,
  isLoading,
}: TimeSlotGridProps) {
  if (isLoading) {
    return (
      <div
        className="grid grid-cols-3 sm:grid-cols-4 gap-2"
        data-ocid="booking.timeslot.loading_state"
      >
        {Array.from({ length: 8 }, (_, i) => (
          <Skeleton key={`slot-skel-${i + 1}`} className="h-10 rounded-lg" />
        ))}
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <div
        className="flex flex-col items-center gap-2 py-6 text-center"
        data-ocid="booking.timeslot.empty_state"
      >
        <Clock className="w-8 h-8 text-muted-foreground/50" />
        <p className="text-sm text-muted-foreground">
          No available slots for this date. Please try another day.
        </p>
      </div>
    );
  }

  return (
    <fieldset
      className="grid grid-cols-3 sm:grid-cols-4 gap-2"
      aria-label="Available time slots"
      data-ocid="booking.timeslot_grid"
    >
      {slots.map((slot, i) => (
        <button
          key={slot}
          type="button"
          onClick={() => onSelect(slot)}
          data-ocid={`booking.timeslot.${i + 1}`}
          className={`h-10 rounded-lg text-sm font-medium transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring border ${
            selected === slot
              ? "bg-primary text-primary-foreground border-primary shadow-luxury"
              : "bg-card border-border text-foreground hover:border-primary/60 hover:bg-primary/5"
          }`}
          aria-pressed={selected === slot}
        >
          {formatSlot(slot)}
        </button>
      ))}
    </fieldset>
  );
}
