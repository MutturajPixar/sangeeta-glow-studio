import type { Beautician } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Check, Star } from "lucide-react";

interface BeauticianCardProps {
  beautician: Beautician;
  isSelected: boolean;
  onSelect: (beautician: Beautician) => void;
  index: number;
}

const AVATAR_COLORS = [
  "from-rose-300 to-pink-400",
  "from-amber-300 to-orange-400",
  "from-purple-300 to-fuchsia-400",
  "from-teal-300 to-cyan-400",
  "from-indigo-300 to-blue-400",
];

export function BeauticianCard({
  beautician,
  isSelected,
  onSelect,
  index,
}: BeauticianCardProps) {
  const initials = beautician.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  const gradientClass = AVATAR_COLORS[index % AVATAR_COLORS.length];

  return (
    <button
      type="button"
      onClick={() => onSelect(beautician)}
      data-ocid={`booking.beautician_card.${index}`}
      className={`w-full text-left rounded-xl border-2 p-4 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
        isSelected
          ? "border-primary bg-primary/5 shadow-luxury"
          : "border-border bg-card hover:border-primary/50 hover:shadow-elegant"
      }`}
      aria-pressed={isSelected}
    >
      <div className="flex items-start gap-3">
        <div
          className={`flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br ${gradientClass} flex items-center justify-center text-white font-bold text-sm font-display`}
          aria-hidden="true"
        >
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold text-foreground font-display">
              {beautician.name}
            </h3>
            <div
              className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-smooth ${
                isSelected ? "bg-primary border-primary" : "border-border"
              }`}
            >
              {isSelected && (
                <Check className="w-3 h-3 text-primary-foreground" />
              )}
            </div>
          </div>
          <div className="flex items-center gap-3 mt-1 mb-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Briefcase className="w-3.5 h-3.5" />
              {Number(beautician.yearsExperience)} yrs exp
            </span>
            <span className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-foreground font-medium">Expert</span>
            </span>
          </div>
          {beautician.specializations.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {beautician.specializations.slice(0, 3).map((spec) => (
                <Badge
                  key={spec}
                  variant="secondary"
                  className="text-[11px] px-2 py-0 capitalize"
                >
                  {spec}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>
      {beautician.bio && (
        <p className="mt-2 text-xs text-muted-foreground line-clamp-2 pl-0">
          {beautician.bio}
        </p>
      )}
    </button>
  );
}
