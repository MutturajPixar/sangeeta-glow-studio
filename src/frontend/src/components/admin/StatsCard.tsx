import { Card, CardContent } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

interface StatsCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  sub?: string;
  ocid?: string;
}

export function StatsCard({
  label,
  value,
  icon: Icon,
  sub,
  ocid,
}: StatsCardProps) {
  return (
    <Card className="border-border shadow-elegant" data-ocid={ocid}>
      <CardContent className="p-5">
        <div className="flex items-start gap-4">
          <div className="size-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <Icon className="size-5 text-primary" />
          </div>
          <div className="min-w-0">
            <div className="font-display text-2xl font-semibold text-foreground leading-tight">
              {value}
            </div>
            <div className="text-xs text-muted-foreground font-body mt-0.5">
              {label}
            </div>
            {sub && (
              <div className="text-xs text-primary font-body mt-1">{sub}</div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
