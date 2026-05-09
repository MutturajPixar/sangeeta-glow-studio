import type { Service } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Check, Clock, DollarSign } from "lucide-react";

interface ServiceCardProps {
  service: Service;
  isSelected: boolean;
  onSelect: (service: Service) => void;
  index: number;
}

const CATEGORY_COLORS: Record<string, string> = {
  hair: "bg-amber-100 text-amber-800 border-amber-200",
  skin: "bg-rose-100 text-rose-800 border-rose-200",
  nails: "bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200",
  makeup: "bg-pink-100 text-pink-800 border-pink-200",
};

export function ServiceCard({
  service,
  isSelected,
  onSelect,
  index,
}: ServiceCardProps) {
  const priceInDollars = Number(service.basePrice) / 100;
  const categoryKey = String(service.category);
  const badgeClass =
    CATEGORY_COLORS[categoryKey] ?? "bg-muted text-foreground border-border";

  return (
    <button
      type="button"
      onClick={() => onSelect(service)}
      data-ocid={`booking.service_card.${index}`}
      className={`w-full text-left rounded-xl border-2 p-4 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
        isSelected
          ? "border-primary bg-primary/5 shadow-luxury"
          : "border-border bg-card hover:border-primary/50 hover:shadow-elegant"
      }`}
      aria-pressed={isSelected}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h3 className="font-semibold text-foreground font-display text-base leading-tight">
              {service.name}
            </h3>
            <Badge
              variant="outline"
              className={`text-[11px] font-medium capitalize px-2 py-0.5 ${badgeClass}`}
            >
              {categoryKey}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {service.description}
          </p>
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1 text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              {Number(service.durationMinutes)} min
            </span>
            <span className="flex items-center gap-1 font-semibold text-foreground">
              <DollarSign className="w-3.5 h-3.5" />
              {priceInDollars.toFixed(2)}
            </span>
          </div>
        </div>
        <div
          className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-smooth mt-0.5 ${
            isSelected ? "bg-primary border-primary" : "border-border"
          }`}
        >
          {isSelected && (
            <Check className="w-3.5 h-3.5 text-primary-foreground" />
          )}
        </div>
      </div>
    </button>
  );
}
